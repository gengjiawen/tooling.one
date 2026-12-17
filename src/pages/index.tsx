import Link from "next/link"
import { Layout } from "../components/Layout"
import { tools } from "~/tools"
import { useI18n } from "~/i18n"

export default function HomePage() {
  const { t } = useI18n()
  return (
    <Layout>
      <div className="p-5 max-w-(--breakpoint-lg)">
        <div className="bg-cyan-100 text-cyan-700 font-bold p-5 rounded-lg space-y-3">
          <p>{t("home.description")}</p>
          <p className="">
            {t("home.suggestPrefix")}
            <a
              href="https://github.com/gengjiawen/tooling.one/issues"
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {t("home.suggestSuffix")}
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-5 p-5 max-w-(--breakpoint-lg)">
        {tools.map((tool) => {
          return (
            <Link
              href={tool.link}
              key={tool.nameKey}
              className="border rounded-lg p-5 font-bold hover:bg-zinc-100"
            >
              {t(tool.nameKey)}
            </Link>
          )
        })}
      </div>
      <div className="p-5 max-w-(--breakpoint-lg)">
        <a
          target="_blank"
          rel="noopener nofollow"
          href="https://github.com/sponsors/egoist"
          className="border-2 border-pink-400 text-pink-500 font-bold flex items-center justify-center p-5 rounded-lg text-xl space-x-2 hover:bg-pink-50"
        >
          <img
            alt={t("home.sponsorLogoAlt")}
            src="/github-sponsors-logo.svg"
            className="w-10 h-10"
          />
          <span>{t("home.sponsor")}</span>
        </a>
      </div>
    </Layout>
  )
}
