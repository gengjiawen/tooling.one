import { useEffect, useState } from "react"
import type { AppProps } from "next/app"
import "../css/tailwind.css"

import Script from "next/script"
import { I18nProvider } from "../i18n"

function MyApp({ Component, pageProps }: AppProps) {
  const [enableAnalytics, setEnableAnalytics] = useState(false)

  useEffect(() => {
    if (
      process.env.NODE_ENV === "production" &&
      location.hostname === "tooling.one"
    ) {
      setEnableAnalytics(true)
    }
  }, [])

  return (
    <I18nProvider>
      <Component {...pageProps} />
      {enableAnalytics && (
        <Script
          strategy="afterInteractive"
          data-website-id="4ff6897f-d635-4c16-8c67-91c40fae7281"
          src="https://umami.egoist.sh/mami.js"
        />
      )}
    </I18nProvider>
  )
}

// Only uncomment this method if you have blocking data requirements for
// every single page in your application. This disables the ability to
// perform automatic static optimization, causing every page in your app to
// be server-side rendered.
//
// MyApp.getInitialProps = async (appContext) => {
//   // calls page's `getInitialProps` and fills `appProps.pageProps`
//   const appProps = await App.getInitialProps(appContext);
//
//   return { ...appProps }
// }

export default MyApp
