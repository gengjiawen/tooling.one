import React from "react"
import prettier from "prettier"
import parserBabel from "prettier/parser-babel"
import { Layout } from "../components/Layout"
import clsx from "clsx"
import { CopyButton } from "../components/Button"
import { Column, TwoColumns } from "../components/TwoColumns"
import { useI18n } from "../i18n"

const hasFiles = (event: React.DragEvent) =>
  Array.from(event.dataTransfer?.types ?? []).includes("Files")

export default function JsonFormatPage() {
  const { t } = useI18n()
  const [input, setInput] = React.useState("")
  const [output, setOutput] = React.useState("")
  const [error, setError] = React.useState("")
  const [dragging, setDragging] = React.useState(false)

  React.useEffect(() => {
    setError("")
    if (!input) return
    try {
      setOutput(
        prettier.format(input, { parser: "json", plugins: [parserBabel] })
      )
    } catch (err) {
      console.error(err)
      setError(err.message)
    }
  }, [input])

  const handleDragOver = (event: React.DragEvent) => {
    if (!hasFiles(event)) return
    event.preventDefault()
    event.dataTransfer.dropEffect = "copy"
    setDragging(true)
  }

  const handleDragLeave = (event: React.DragEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setDragging(false)
    }
  }

  const handleDrop = async (event: React.DragEvent) => {
    if (!hasFiles(event)) return
    event.preventDefault()
    setDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (!file) return
    setInput(await file.text())
  }

  return (
    <Layout>
      <div
        className="relative"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <TwoColumns>
          <Column
            title={t("common.input")}
            renderRight={() => <CopyButton getValue={() => input} />}
          >
            <div className="mb-2 text-sm text-gray-500">
              {t("jsonFormat.dropHint")}
            </div>
            <textarea
              className="h-full input w-full"
              value={input}
              rows={10}
              onChange={(e) => setInput(e.target.value)}
            ></textarea>
          </Column>
          <Column
            title={t("common.output")}
            renderRight={() => <CopyButton getValue={() => output} />}
          >
            <textarea
              className={clsx(`h-full input w-full`, error && `text-red-500`)}
              value={error || output}
              rows={10}
              disabled
            ></textarea>
          </Column>
        </TwoColumns>
        {dragging && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-blue-500/10">
            <div className="rounded-lg border-2 border-dashed border-blue-500 bg-white px-6 py-4 text-blue-600 shadow">
              {t("jsonFormat.dropOverlay")}
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
