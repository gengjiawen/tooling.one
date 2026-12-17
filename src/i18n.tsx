import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

export type Locale = "en" | "zh"

const STORAGE_KEY = "tooling-one-locale"

const en = {
  "meta.description": "All the tools you need in one place!",

  "tool.httpbin": "HTTP Request Tester",
  "tool.base64": "Base64 Encode/Decode",
  "tool.jwt": "JWT Debugger",
  "tool.urlEncode": "URL Encode/Decode",
  "tool.jsonFormat": "JSON Format",
  "tool.qrcode": "QR Code Generator",
  "tool.htmlToMarkdown": "HTML to Markdown",
  "tool.hash": "Hash (MD5, SHA256, etc)",
  "tool.textCase": "Text Case",
  "tool.base64Image": "Image to Base64",
  "tool.textDiff": "Text Difference",

  "common.copy": "Copy",
  "common.copied": "Copied!",
  "common.input": "Input",
  "common.result": "Result",
  "common.output": "Output",
  "common.sample": "Sample",
  "common.image": "Image",
  "common.text": "Text",
  "common.encoded": "Encoded",
  "common.encodedUrl": "Encoded URL",
  "common.qrCode": "QR Code",
  "common.url": "URL",
  "common.decoded": "Decoded",
  "common.headers": "Headers",
  "common.body": "Body",
  "common.error": "Error",

  "sidebar.language": "Language",
  "sidebar.auto": "Auto",
  "sidebar.english": "English",
  "sidebar.chinese": "中文",

  "home.description":
    "tooling.one is a collection of useful tools for developers, it works locally mostly, no data will be uploaded to any server unless otherwise noted.",
  "home.suggestPrefix":
    "I'm keeping adding new tools to this website, you can also suggest ideas on ",
  "home.suggestSuffix": ".",
  "home.sponsor": "Sponsor this project on GitHub.",
  "home.sponsorLogoAlt": "github sponsors logo",

  "base64Image.tooLarge":
    "Too large, only showing the first 500 characters:",

  "jsonFormat.dropHint": "Paste JSON or drop a .json file here",
  "jsonFormat.dropOverlay": "Drop JSON file to load as input",

  "hash.input": "Input",
  "hash.result": "Result",

  "jwt.invalidToken": "Invalid token",
  "jwt.decoded": "Decoded",
  "jwt.header": "Header:",
  "jwt.payload": "Payload:",
  "jwt.signature": "Signature:",

  "diff.inlineView": "Inline View",
  "diff.hint":
    "Drop a file on either panel to load it. JSON files are formatted automatically.",
  "diff.original": "original",
  "diff.modified": "modified",
  "diff.dropOverlay": "Drop file to replace the {side} panel",

  "textCase.camelCase": "Camel Case",
  "textCase.pascalCase": "Pascal Case",
  "textCase.snakeCase": "Snake Case",
  "textCase.titleCase": "Title Case",
  "textCase.pathCase": "Path Case",
  "textCase.constantCase": "Constant Case",

  "httpbin.title": "HTTP Request Tester",
  "httpbin.descriptionPrefix": "A simplified httpbin. All endpoints under ",
  "httpbin.descriptionSuffix": ".",
  "httpbin.endpoints": "Endpoints",
  "httpbin.run": "Run",
  "httpbin.send": "Send",
  "httpbin.response": "Response",
  "httpbin.requestFailed": "Request failed",
  "httpbin.emptyHint": "Click Run or Send to see the response",

  "httpbin.endpoint.echoGet": "Echo GET request",
  "httpbin.endpoint.echoPost": "Echo POST request",
  "httpbin.endpoint.echoPut": "Echo PUT request",
  "httpbin.endpoint.echoPatch": "Echo PATCH request",
  "httpbin.endpoint.echoDelete": "Echo DELETE request",
  "httpbin.endpoint.headers": "Return request headers",
  "httpbin.endpoint.ip": "Return client IP",
  "httpbin.endpoint.json": "Return sample JSON",
  "httpbin.endpoint.cookies": "Show cookies",
  "httpbin.endpoint.status": "Return status code",
  "httpbin.endpoint.delay": "Delayed response (2s)",
  "httpbin.endpoint.redirect": "Redirect chain",
  "httpbin.endpoint.anything": "Echo anything",
} as const

export type TranslationKey = keyof typeof en

const zh: Record<TranslationKey, string> = {
  "meta.description": "一站式开发者工具集合！",

  "tool.httpbin": "HTTP 请求测试",
  "tool.base64": "Base64 编码/解码",
  "tool.jwt": "JWT 调试器",
  "tool.urlEncode": "URL 编码/解码",
  "tool.jsonFormat": "JSON 格式化",
  "tool.qrcode": "二维码生成器",
  "tool.htmlToMarkdown": "HTML 转 Markdown",
  "tool.hash": "哈希 (MD5, SHA256 等)",
  "tool.textCase": "文本大小写转换",
  "tool.base64Image": "图片转 Base64",
  "tool.textDiff": "文本对比",

  "common.copy": "复制",
  "common.copied": "已复制！",
  "common.input": "输入",
  "common.result": "结果",
  "common.output": "输出",
  "common.sample": "示例",
  "common.image": "图片",
  "common.text": "文本",
  "common.encoded": "编码结果",
  "common.encodedUrl": "编码后的 URL",
  "common.qrCode": "二维码",
  "common.url": "URL",
  "common.decoded": "解码结果",
  "common.headers": "响应头",
  "common.body": "响应体",
  "common.error": "错误",

  "sidebar.language": "语言",
  "sidebar.auto": "自动",
  "sidebar.english": "英文",
  "sidebar.chinese": "中文",

  "home.description":
    "tooling.one 是一个面向开发者的实用工具集合，大部分功能都在本地运行，除非另有说明，否则不会将任何数据上传到服务器。",
  "home.suggestPrefix": "我会持续为这个网站添加新工具，你也可以在 ",
  "home.suggestSuffix": " 上提出建议。",
  "home.sponsor": "在 GitHub 上赞助这个项目。",
  "home.sponsorLogoAlt": "GitHub 赞助 Logo",

  "base64Image.tooLarge": "内容过大，仅显示前 500 个字符：",

  "jsonFormat.dropHint": "粘贴 JSON，或将 .json 文件拖到此处",
  "jsonFormat.dropOverlay": "拖放 JSON 文件以载入输入",

  "hash.input": "输入",
  "hash.result": "结果",

  "jwt.invalidToken": "无效的 Token",
  "jwt.decoded": "解码结果",
  "jwt.header": "Header：",
  "jwt.payload": "Payload：",
  "jwt.signature": "Signature：",

  "diff.inlineView": "内联视图",
  "diff.hint": "将文件拖到任意面板即可加载，JSON 文件会自动格式化。",
  "diff.original": "原始",
  "diff.modified": "修改后",
  "diff.dropOverlay": "拖放文件以替换{side}面板",

  "textCase.camelCase": "小驼峰命名 (camelCase)",
  "textCase.pascalCase": "大驼峰命名 (PascalCase)",
  "textCase.snakeCase": "下划线命名 (snake_case)",
  "textCase.titleCase": "标题格式 (Title Case)",
  "textCase.pathCase": "路径格式 (path/case)",
  "textCase.constantCase": "常量命名 (CONSTANT_CASE)",

  "httpbin.title": "HTTP 请求测试",
  "httpbin.descriptionPrefix": "一个精简版 httpbin，所有接口均位于 ",
  "httpbin.descriptionSuffix": " 下。",
  "httpbin.endpoints": "接口列表",
  "httpbin.run": "运行",
  "httpbin.send": "发送",
  "httpbin.response": "响应",
  "httpbin.requestFailed": "请求失败",
  "httpbin.emptyHint": "点击“运行”或“发送”查看响应",

  "httpbin.endpoint.echoGet": "回显 GET 请求",
  "httpbin.endpoint.echoPost": "回显 POST 请求",
  "httpbin.endpoint.echoPut": "回显 PUT 请求",
  "httpbin.endpoint.echoPatch": "回显 PATCH 请求",
  "httpbin.endpoint.echoDelete": "回显 DELETE 请求",
  "httpbin.endpoint.headers": "返回请求头",
  "httpbin.endpoint.ip": "返回客户端 IP",
  "httpbin.endpoint.json": "返回示例 JSON",
  "httpbin.endpoint.cookies": "显示 Cookies",
  "httpbin.endpoint.status": "返回状态码",
  "httpbin.endpoint.delay": "延迟响应 (2 秒)",
  "httpbin.endpoint.redirect": "重定向链",
  "httpbin.endpoint.anything": "回显任意请求",
}

const messages: Record<Locale, Record<TranslationKey, string>> = { en, zh }

export type LocalePreference = Locale | "auto"

type I18nContextValue = {
  locale: Locale
  localePreference: LocalePreference
  setLocalePreference: (preference: LocalePreference) => void
  t: (
    key: TranslationKey,
    vars?: Record<string, string | number>
  ) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

const detectBrowserLocale = (): Locale =>
  navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"

export const I18nProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const [localePreference, setLocalePreferenceState] =
    useState<LocalePreference>("auto")
  const [browserLocale, setBrowserLocale] = useState<Locale>("en")

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === "auto" || saved === "en" || saved === "zh") {
      setLocalePreferenceState(saved)
    }

    const updateBrowserLocale = () => {
      setBrowserLocale(detectBrowserLocale())
    }
    updateBrowserLocale()
    window.addEventListener("languagechange", updateBrowserLocale)
    return () => {
      window.removeEventListener("languagechange", updateBrowserLocale)
    }
  }, [])

  const locale = localePreference === "auto" ? browserLocale : localePreference

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"
  }, [locale])

  const setLocalePreference = useCallback(
    (nextPreference: LocalePreference) => {
      setLocalePreferenceState(nextPreference)
      localStorage.setItem(STORAGE_KEY, nextPreference)
    },
    []
  )

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => {
      let text = messages[locale][key] ?? en[key] ?? key
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.replace(new RegExp(`\\{${name}\\}`, "g"), String(value))
        }
      }
      return text
    },
    [locale]
  )

  const value = useMemo(
    () => ({ locale, localePreference, setLocalePreference, t }),
    [locale, localePreference, setLocalePreference, t]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export const useI18n = () => {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider")
  }
  return context
}
