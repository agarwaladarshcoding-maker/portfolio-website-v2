import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Search Console ownership: keep this or verification is lost. */}
        <meta name="google-site-verification" content="3Vu-VFqyPc0ybl0Yl3sVwMcFjRdYh-hBj52dP_aLfxs" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500&display=swap"
        />
        {/* Reveal animations start hidden; show everything when JavaScript is off. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="transform"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
