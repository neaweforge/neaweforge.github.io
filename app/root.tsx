import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

// Yazı tipleri siteden yüklenir; Google Fonts'a istek gitmez.
import cinzelLatin from "./fonts/cinzel_latin.woff2?url";
import cinzelLatinExt from "./fonts/cinzel_latin_ext.woff2?url";
import jostLatin from "./fonts/jost_latin.woff2?url";
import jostLatinExt from "./fonts/jost_latin_ext.woff2?url";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/nav.css";
import "./styles/footer.css";
import "./styles/layout.css";
import "./styles/app_view.css";

import { themeLangBootScript } from "./lib/theme_lang";
import { ThemeLangProvider } from "./lib/theme_lang_context";
import { Nav } from "./components/nav";
import { Footer } from "./components/footer";
import { SkipLink } from "./components/skip_link";
import { organizationJsonLd } from "./lib/json_ld";

// Neden: ön yükleme olmazsa tarayıcı yazı tiplerini CSS'ten sonra bulur; ilk çizim yedek
// yazı tipiyle başlar ve gözle görülür biçimde değişir.
const preloadedFonts = [cinzelLatin, cinzelLatinExt, jostLatin, jostLatinExt];

// Kısıt: alt sayfalara kendiliğinden geçmez; buildMeta (lib/seo.ts) matches ile ekler.
export function meta() {
  return [{ "script:ld+json": organizationJsonLd() }];
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    // Kısıt: açılış betiği bu öğeyi hydration öncesinde değiştirir; DOM'daki değer kalmalı.
    <html lang="en" data-theme="auto" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Reddedilen: SVG favicon; amblem raster çizim, .ico dosyasını her tarayıcı açar. */}
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple_touch_icon.png" />
        <link rel="manifest" href="/site_manifest.json" />
        {preloadedFonts.map((href) => (
          <link key={href} rel="preload" as="font" type="font/woff2" href={href} crossOrigin="anonymous" />
        ))}
        <Meta />
        <Links />
        {/* Kayıtlı tema ve dili ilk çizimden önce uygular (lib/theme_lang.ts). */}
        <script dangerouslySetInnerHTML={{ __html: themeLangBootScript }} />
      </head>
      <body>
        {/* Kısıt: belgedeki ilk odaklanabilir öğe olmalı. */}
        <SkipLink />
        <ThemeLangProvider>
          <Nav />
          {children}
          <Footer />
        </ThemeLangProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
