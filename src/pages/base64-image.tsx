import { useState } from "react"
import { CopyButton } from "../components/Button"
import { CodeBlock } from "../components/CodeBlock"
import { Layout } from "../components/Layout"
import { Column, TwoColumns } from "../components/TwoColumns"
import { useI18n } from "../i18n"

export default function Base64ImagePage() {
  const { t } = useI18n()
  const [result, setResult] = useState("")

  const handleChange = (e: any) => {
    const file = e.target.files[0]
    const reader = new FileReader()
    reader.onloadend = () => {
      setResult(reader.result.toString())
    }
    reader.onerror = (err) => {
      alert(err)
    }
    reader.readAsDataURL(file)
  }

  return (
    <Layout>
      <TwoColumns>
        <Column title={t("common.image")}>
          <input type="file" accept="image/*" onChange={handleChange} />
          {result && (
            <div className="mt-5">
              <img src={result} />
            </div>
          )}
        </Column>
        <Column
          title={t("common.result")}
          renderRight={() => <CopyButton getValue={() => result} />}
        >
          {result && (
            <div>
              {result.length > 500 && (
                <div className="mb-1 text-zinc-400">
                  {t("base64Image.tooLarge")}
                </div>
              )}
              <CodeBlock
                code={`${result.slice(0, 500)}${
                  result.length > 500 ? `...` : ``
                }`}
              />
            </div>
          )}
        </Column>
      </TwoColumns>
    </Layout>
  )
}
