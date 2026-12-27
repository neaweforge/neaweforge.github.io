import type { ElementType, ReactNode } from "react";
import type { LocalizedText } from "../data/games";

interface LocalizedProps {
  text: LocalizedText;
  /** Her dil için bir kez çizilen öğe; varsayılanı blok <p>. */
  as?: ElementType;
  /** Blok yerine satır içi görünürlük sınıflarını (en_inline / tr_inline) kullanır. */
  inline?: boolean;
  className?: string;
  /** İki dilde de metnin önünde çizilir (ör. geri oku). */
  before?: ReactNode;
  /** İki dilde de metnin ardından çizilir (ör. süs oku). */
  children?: ReactNode;
}

// Neden: iki dil de çizilir, base.css <html lang> değerine göre birini gösterir. Dile göre
// ayrı adrese geçilirse çağıran yerler değil, yalnızca bu bileşen değişir.
export function Localized({ text, as, inline = false, className, before, children }: LocalizedProps) {
  const Tag: ElementType = as ?? (inline ? "span" : "p");
  const suffix = inline ? "inline" : "content";
  const base = className ? `${className} ` : "";
  return (
    <>
      <Tag className={`${base}en_${suffix}`}>
        {before}
        {text.en}
        {children}
      </Tag>
      <Tag className={`${base}tr_${suffix}`}>
        {before}
        {text.tr}
        {children}
      </Tag>
    </>
  );
}

// Neden: aria-label gibi tek metin alan öznitelikler CSS ile dil değiştiremez; iki dil birlikte yazılır.
export function bilingualLabel(text: LocalizedText): string {
  return `${text.en} / ${text.tr}`;
}
