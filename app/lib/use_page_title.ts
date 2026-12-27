import { useEffect } from "react";
import type { LocalizedText } from "../data/games";
import { useThemeLang } from "./theme_lang_context";
import { effectiveLang } from "./theme_lang";

interface PageMetaCopy {
  title: LocalizedText;
  /** İsteğe bağlı; verilmezse açıklama etiketi değişmez. */
  description?: LocalizedText;
}

// Neden: taranan HTML İngilizce kalır (seo.ts); bu yalnızca ziyaretçinin sekmesini diline uydurur.
export function usePageTitle({ title, description }: PageMetaCopy): void {
  const { lang } = useThemeLang();
  // Neden: çağıranlar nesneyi satır içinde kurar; nesneye bağlanan effect her çizimde çalışırdı.
  const { en: titleEn, tr: titleTr } = title;
  const descriptionEn = description?.en;
  const descriptionTr = description?.tr;

  useEffect(() => {
    const active = effectiveLang(lang, navigator.language);
    document.title = active === "tr" ? titleTr : titleEn;
    const text = active === "tr" ? descriptionTr : descriptionEn;
    if (text !== undefined) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", text);
    }
  }, [lang, titleEn, titleTr, descriptionEn, descriptionTr]);
}
