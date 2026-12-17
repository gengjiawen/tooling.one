import type { editor as MonacoEditor } from "monaco-editor"
import { useEffect, useRef, useState } from "react"
import { Layout } from "../components/Layout"
import { MONACO_LANGUAGES, MONACO_PATH } from "../generated/monaco-editor"
import { useI18n } from "../i18n"

const loadMonaco = async (): Promise<typeof import("monaco-editor")> => {
  // @ts-expect-error
  if (window.monaco) return window.monaco

  return new Promise((resolve) => {
    const script = document.createElement("script")
    script.src = `${MONACO_PATH}/min/vs/loader.js`
    script.id = "monaco-loader"
    script.onload = () => {
      // @ts-expect-error
      window.require.config({ paths: { vs: `${MONACO_PATH}/min/vs` } })
      // @ts-expect-error
      window.require(["vs/editor/editor.main"], () => {
        // @ts-expect-error
        resolve(window.monaco)
      })
    }
    document.body.appendChild(script)
  })
}

const getMonaco = (): typeof import("monaco-editor") | undefined => {
  // @ts-expect-error
  return window.monaco
}

const getMonacoFileUrl = (language: string, filename: string) => {
  const monaco = getMonaco()
  const isTS = language === "typescript"
  const isJS = language === "javascript"
  if (isTS || isJS) {
    return monaco.Uri.file(filename + (isTS ? ".tsx" : ".jsx"))
  }
  return undefined
}

type DiffSide = "original" | "modified"

const isJsonFile = (file: File, content: string) => {
  const name = file.name.toLowerCase()
  return (
    name.endsWith(".json") ||
    file.type === "application/json" ||
    file.type.endsWith("+json") ||
    /^\s*[\[{]/.test(content)
  )
}

const formatJson = (content: string) => {
  try {
    return JSON.stringify(JSON.parse(content), null, 2)
  } catch {
    return content
  }
}

const hasFiles = (event: DragEvent) =>
  Array.from(event.dataTransfer?.types ?? []).includes("Files")

export default function TextDiffPage() {
  const { t } = useI18n()
  const editorContainer = useRef<HTMLDivElement | null>(null)
  const [language, setLanguage] = useState("text")
  const [inlineView, setInlineView] = useState(false)
  const [dragSide, setDragSide] = useState<DiffSide | null>(null)

  const [diffEditor, setDiffEditor] =
    useState<MonacoEditor.IStandaloneDiffEditor | null>(null)

  const createModel = (
    value: string,
    language: string,
    type: DiffSide
  ) => {
    const monaco = getMonaco()
    return monaco.editor.createModel(
      value,
      language,
      getMonacoFileUrl(language, type)
    )
  }

  const initEditor = async () => {
    const monaco = await loadMonaco()
    // Disable type errors
    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: false,
    })

    // Tell typescript to use 'react' for jsx files.
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      jsx: monaco.languages.typescript.JsxEmit.React,
    })

    const originalModel = createModel(`Hello World`, language, "original")
    const modifiedModel = createModel(`Goodbye World`, language, "modified")
    const editor = monaco.editor.createDiffEditor(editorContainer.current, {
      enableSplitViewResizing: false,
      renderSideBySide: !inlineView,
      originalEditable: true,
    })
    editor.setModel({
      original: originalModel,
      modified: modifiedModel,
    })

    setDiffEditor(editor)

    const cleanups = (["original", "modified"] as const).map((side) => {
      const sideEditor =
        side === "original"
          ? editor.getOriginalEditor()
          : editor.getModifiedEditor()
      const node = sideEditor.getDomNode()
      if (!node) return () => {}

      const onDragOver = (event: DragEvent) => {
        if (!hasFiles(event)) return
        event.preventDefault()
        event.stopPropagation()
        if (event.dataTransfer) event.dataTransfer.dropEffect = "copy"
        setDragSide(side)
      }
      const onDragLeave = (event: DragEvent) => {
        if (!node.contains(event.relatedTarget as Node | null)) {
          setDragSide((current) => (current === side ? null : current))
        }
      }
      const onDrop = async (event: DragEvent) => {
        if (!hasFiles(event)) return
        event.preventDefault()
        event.stopPropagation()
        setDragSide(null)
        const file = event.dataTransfer?.files?.[0]
        if (!file) return
        const raw = await file.text()
        const value = isJsonFile(file, raw) ? formatJson(raw) : raw
        const model = editor.getModel()
        if (!model) return
        const target = side === "original" ? model.original : model.modified
        target.setValue(value)
      }

      node.addEventListener("dragover", onDragOver, true)
      node.addEventListener("dragleave", onDragLeave, true)
      node.addEventListener("drop", onDrop, true)

      return () => {
        node.removeEventListener("dragover", onDragOver, true)
        node.removeEventListener("dragleave", onDragLeave, true)
        node.removeEventListener("drop", onDrop, true)
      }
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
      editor.dispose()
    }
  }

  useEffect(() => {
    let cleanup: (() => void) | undefined
    initEditor().then((dispose) => {
      cleanup = dispose
    })

    return () => {
      cleanup?.()
    }
  }, [])

  useEffect(() => {
    if (diffEditor) {
      const monaco = getMonaco()
      if (monaco) {
        const models = diffEditor.getModel()

        if (language === "typescript" || language === "javascript") {
          // Currently no way to change model uri, so we have to recreate the model
          const orignal = models.original.getValue()
          const modified = models.modified.getValue()
          models.original.dispose()
          models.modified.dispose()
          const originalModel = createModel(orignal, language, "original")
          const modifiedModel = createModel(modified, language, "modified")
          diffEditor.setModel({
            original: originalModel,
            modified: modifiedModel,
          })
        } else {
          monaco.editor.setModelLanguage(models.modified, language)
          monaco.editor.setModelLanguage(models.original, language)
        }
      }
    }
  }, [language])

  useEffect(() => {
    if (diffEditor) {
      diffEditor.updateOptions({
        renderSideBySide: !inlineView,
      })
    }
  }, [inlineView])

  return (
    <Layout>
      <div className="h-screen flex flex-col">
        <header className="h-12 border-b shrink-0 flex items-center px-3 space-x-5">
          <select
            value={language}
            className="bg-white p-1 border rounded-lg"
            onChange={(e) => setLanguage(e.target.value)}
          >
            {MONACO_LANGUAGES.map((lang) => {
              return (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              )
            })}
          </select>
          <label className="space-x-1 flex items-center">
            <input
              type="checkbox"
              checked={inlineView}
              onChange={(e) => setInlineView(e.target.checked)}
            />
            <span>{t("diff.inlineView")}</span>
          </label>
          <span className="text-sm text-gray-500">{t("diff.hint")}</span>
        </header>
        <div className="relative h-full">
          <div ref={editorContainer} className="h-full"></div>
          {dragSide && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-blue-500/10">
              <div className="rounded-lg border-2 border-dashed border-blue-500 bg-white px-6 py-4 text-blue-600 shadow">
                {t("diff.dropOverlay", {
                  side: t(
                    dragSide === "original"
                      ? "diff.original"
                      : "diff.modified"
                  ),
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
