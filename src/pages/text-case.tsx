import { useEffect, useState } from "react"
import {
  camelCase,
  pascalCase,
  pathCase,
  snakeCase,
  constantCase,
} from "case-anything"
import titleCase from "title"
import { Layout } from "../components/Layout"
import { Textarea } from "../components/Textarea"
import { Column, TwoColumns } from "../components/TwoColumns"
import { CopyButton } from "../components/Button"
import type { TranslationKey } from "../i18n"
import { useI18n } from "../i18n"

export default function TextCasePage() {
  const { t } = useI18n()
  const [input, setInput] = useState("")

  const [result, setResult] = useState<
    {
      nameKey: TranslationKey
      value: string
      convert: (value: string) => string
    }[]
  >([
    {
      nameKey: "textCase.camelCase",
      value: "",
      convert: (value) => camelCase(value),
    },
    {
      nameKey: "textCase.pascalCase",
      value: "",
      convert: (value) => pascalCase(value),
    },
    {
      nameKey: "textCase.snakeCase",
      value: "",
      convert: (value) => snakeCase(value),
    },
    {
      nameKey: "textCase.titleCase",
      value: "",
      convert: (value) => titleCase(value),
    },
    {
      nameKey: "textCase.pathCase",
      value: "",
      convert: (value) => pathCase(value),
    },
    {
      nameKey: "textCase.constantCase",
      value: "",
      convert: (value) => constantCase(value),
    },
  ])

  useEffect(() => {
    setResult((result) =>
      result.map((item) => {
        return {
          ...item,
          value: item.convert(input),
        }
      })
    )
  }, [input])

  return (
    <Layout>
      <TwoColumns>
        <Column title={t("common.input")}>
          <Textarea value={input} fullWidth onChange={setInput} />
        </Column>
        <Column title={t("common.result")}>
          {input && (
            <div className="space-y-5">
              {result.map((item) => {
                return (
                  <div key={item.nameKey}>
                    <div className="mb-1 flex items-center justify-between">
                      <span>{t(item.nameKey)}</span>
                      <CopyButton getValue={() => item.value} />
                    </div>
                    <pre className="code">{item.value}</pre>
                  </div>
                )
              })}
            </div>
          )}
        </Column>
      </TwoColumns>
    </Layout>
  )
}
