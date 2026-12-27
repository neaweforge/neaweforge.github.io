import { contactEmailAddress } from "../lib/contact";
import type { LegalBlock, LegalDoc, LegalDocLanguageContent, LegalSection } from "./legal_types";

// Kısıt: adres boş slota loader'da çevrilir, görünümde değil; yoksa HTML'deki veri kopyasında
// kalır. Kaynak metin değişmez.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → İLETİŞİM ADRESİNİN KORUNMASI (Aşama 4)
export const emailSlotHtml = '<span class="email_slot"></span>';

function slot(text: string): string {
  return text.split(contactEmailAddress()).join(emailSlotHtml);
}

function slotBlock(block: LegalBlock): LegalBlock {
  switch (block.kind) {
    case "subtitle":
    case "paragraph":
    case "info":
      return { ...block, html: slot(block.html) };
    case "warn":
      return { ...block, title: slot(block.title), html: slot(block.html) };
    case "list":
      return { ...block, items: block.items.map(slot) };
    case "table":
      return { ...block, rows: block.rows.map((row) => row.map(slot)) };
  }
}

function slotSection(section: LegalSection): LegalSection {
  return { ...section, title: slot(section.title), blocks: section.blocks.map(slotBlock) };
}

function slotContent(content: LegalDocLanguageContent): LegalDocLanguageContent {
  return { ...content, sections: content.sections.map(slotSection) };
}

export function withEmailSlots(doc: LegalDoc): LegalDoc {
  return { ...doc, en: slotContent(doc.en), tr: slotContent(doc.tr) };
}
