import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased selection:bg-blue-600 selection:text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Main />
        </div>
        <NextScript />
      </body>
    </Html>
  );
}
