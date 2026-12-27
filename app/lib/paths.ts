import { legalDocTypes, type LegalDocType } from "../content/legal_types";
import { games } from "../data/games";

// Kısıt: site içi bütün adresler burada, sonunda / ile kurulur; GitHub Pages /'siz adresi
// 301 ile yönlendirir. Ön derleme de aynı işlevleri kullanır.

export const homePath = "/";

// Ana sayfanın bölümleri; menü bunlara her sayfadan bağlanır.
export const homeSectionId = {
  games: "games",
  announcements: "announcements",
  studio: "studio",
  contact: "contact",
} as const;
export type HomeSection = keyof typeof homeSectionId;

export function homeSectionPath(section: HomeSection): string {
  return `${homePath}#${homeSectionId[section]}`;
}

export function gamePath(gameSlug: string): string {
  return `/${gameSlug}/`;
}

// Kısıt: yasal adresler mağaza kayıtlarında yazılıdır, değiştirilemez.
export function legalPath(gameSlug: string, docType: LegalDocType): string {
  return `/${gameSlug}/${docType}/`;
}

// Kısıt: ön derlenen ve arama motoruna açık sayfalar; /404 bilerek yok.
export function contentPaths(): string[] {
  const paths = [homePath];
  for (const game of games) {
    paths.push(gamePath(game.slug), ...legalDocTypes.map((docType) => legalPath(game.slug, docType)));
  }
  return paths;
}

// Küçüğü üst barda, büyüğü ana sayfanın girişinde.
export const brandEmblemSmall = "/img/brand/neawe_forge_emblem_160.webp";
export const brandEmblemLarge = "/img/brand/neawe_forge_emblem_512.webp";

// Yayındaki alan adı (public/CNAME); canonical, Open Graph ve JSON-LD tam adres ister.
export const siteUrl = "https://neaweforge.com";

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path}`;
}

// Neden: oyun ve yasal sayfa modülleri birden çok route'a hizmet eder; her route'un kendi id'si olur.

export function gameRouteId(gameSlug: string): string {
  return `game_page/${gameSlug}`;
}

export function legalRouteId(gameSlug: string, docType: LegalDocType): string {
  return `legal_page/${gameSlug}/${docType}`;
}

// Kısıt: route'larda parametre yok; loader oyunu ve belgeyi kendi adresinden okur.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → ROUTE HARİTASI
export function pathSegments(url: string): string[] {
  return new URL(url).pathname.split("/").filter(Boolean);
}

// Kısıt: her sayfanın <main> öğesi bu id'yi ve tabIndex={-1} taşır; yoksa odak taşınmaz.
export const mainContentId = "main_content";
