import React from "react"
import { Sidebar } from "./Sidebar"
import Head from "next/head"
import { tools } from "~/tools"
import { useRouter } from "next/router"
import { useI18n } from "~/i18n"

export const Layout: React.FC<{
  title?: string
  children?: React.ReactNode
}> = ({ children, title }) => {
  const router = useRouter()
  const { t } = useI18n()
  const tool = React.useMemo(
    () => tools.find((item) => item.link === router.asPath),
    [router.asPath]
  )

  const documentTitle = title || (tool && t(tool.nameKey))

  return (
    <>
      <Head>
        <title>
          {documentTitle ? `${documentTitle} - One Tooling` : `One Tooling`}
        </title>
        <meta name="description" content={t("meta.description")} />
      </Head>
      <div className="bg-gray-50 pt-12 md:pt-0">
        <Sidebar />
        <main className="flex-1 md:ml-72 min-h-screen">{children}</main>
      </div>
    </>
  )
}
