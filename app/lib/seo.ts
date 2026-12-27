import type { MetaDescriptor } from "react-router";
import { absoluteUrl } from "./paths";

// Neden: yalnızca okunan alanlar; tek bir route'un üretilmiş tipine bağlanmaz.
interface MinimalMetaMatch {
  id: string;
  meta: MetaDescriptor[];
}

interface PageMetaInput {
  // Kısıt: React Router sayfa başına tek meta() kullanır; root'un Organization şeması
  // matches ile elle eklenmezse alt sayfalarda kaybolur.
  matches: (MinimalMetaMatch | undefined)[];
  path: string;
  title: string;
  description: string;
  /** Arama dizinine girmeyen sayfada (404) açılır. */
  noindex?: boolean;
}

const ogImageUrl = absoluteUrl("/og_image.png");
const ogImageWidth = 1200;
const ogImageHeight = 630;
const ogImageAlt = "Neawe Forge emblem — a steel N wreathed in flame inside a bronze ring";

// Bütün sayfaların başlık, açıklama, canonical, Open Graph ve Twitter etiketlerinin tek kaynağı.
export function buildMeta({ matches, path, title, description, noindex }: PageMetaInput): MetaDescriptor[] {
  const rootMeta = matches.find((m): m is MinimalMetaMatch => m !== undefined && m.id === "root")?.meta ?? [];
  const url = absoluteUrl(path);
  const tags: MetaDescriptor[] = [
    ...rootMeta,
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Neawe Forge" },
    // Kısıt: taranan HTML her zaman İngilizcedir, ayrı Türkçe adres yoktur; alternate Türkçesini bildirir.
    // bkz. NFDS neaweforgecom/nfsite_quick_context.md → DİL VE TEMA SİSTEMİ
    { property: "og:locale", content: "en_US" },
    { property: "og:locale:alternate", content: "tr_TR" },
    // Kısıt: PNG kalır; mesajlaşma uygulamaları paylaşım görselinde WebP'yi güvenilir biçimde açmıyor.
    { property: "og:image", content: ogImageUrl },
    { property: "og:image:width", content: String(ogImageWidth) },
    { property: "og:image:height", content: String(ogImageHeight) },
    { property: "og:image:alt", content: ogImageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: ogImageUrl },
    { name: "twitter:image:alt", content: ogImageAlt },
  ];
  if (noindex) {
    tags.push({ name: "robots", content: "noindex" });
  }
  return tags;
}
