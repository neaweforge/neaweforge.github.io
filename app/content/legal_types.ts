export type LegalDocType = "privacy_policy" | "terms_of_service";

export const legalDocTypes: readonly LegalDocType[] = ["privacy_policy", "terms_of_service"];

export function isLegalDocType(value: string): value is LegalDocType {
  return (legalDocTypes as readonly string[]).includes(value);
}

// Neden: biçim etiketleri ham HTML kalır; metin kelimesi kelimesine korunur ve yalnızca
// geliştiricinin yazdığı metindir.
export type LegalBlock =
  | { kind: "subtitle"; html: string }
  | { kind: "paragraph"; html: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; headers?: string[]; rows: string[][] }
  | { kind: "info"; html: string }
  | { kind: "warn"; title: string; html: string };

export interface LegalSection {
  number: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocLanguageContent {
  docTitleLine1: string;
  docTitleLine2: string;
  headerSub: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export interface LegalDoc {
  version: string;
  developer: string;
  application: string;
  en: LegalDocLanguageContent;
  tr: LegalDocLanguageContent;
}
