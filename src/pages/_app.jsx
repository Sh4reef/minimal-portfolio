import clsx from "clsx";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Head from "next/head";
import { Provider } from "jotai";
import { store } from "@/atoms";

const SaansFont = localFont({
  src: "./saans-font.woff2",
  display: "swap",
});

const JetBrainsMonoFont = JetBrains_Mono({
  display: "swap",
  variable: "--font-monospace",
  subsets: ["latin"],
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Syarif Dairani — AI-Native Software Engineer</title>
        <meta
          name="description"
          content="Syarif Dairani is an AI-native frontend and cross-platform software engineer based in Bali, crafting web & mobile interfaces with Google Antigravity, Claude Code, Codex, Cursor, and Perplexity."
        />
        <meta
          property="og:title"
          content="Syarif Dairani — AI-Native Software Engineer"
        />
        <meta
          name="og:description"
          content="Syarif Dairani is an AI-native frontend and cross-platform software engineer based in Bali, crafting web & mobile interfaces."
        />
        <meta
          property="og:site_name"
          content="Syarif Dairani — Software Engineer"
        />
        <meta property="og:image" content="https://syarifd.com/og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Syarif Dairani — AI-Native Software Engineer"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@sh4reef_py_old" />
        <meta
          name="twitter:title"
          content="Syarif Dairani — AI-Native Software Engineer"
        />
        <meta
          name="twitter:description"
          content="Syarif Dairani is an AI-native frontend and cross-platform software engineer based in Bali."
        />
        <meta name="twitter:image" content="https://syarifd.com/og.png" />
      </Head>
      <div className={clsx(SaansFont.className, JetBrainsMonoFont.variable)}>
        <Provider store={store}>
          <Header />
          <Component {...pageProps} />
          <Footer />
        </Provider>
      </div>
    </>
  );
}
