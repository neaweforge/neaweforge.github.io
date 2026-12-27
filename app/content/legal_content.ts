import { games } from "../data/games";
import { legalDocTypes, type LegalDoc, type LegalDocType } from "./legal_types";
import { privacyPolicy } from "./words_and_hammers/privacy_policy";
import { termsOfService } from "./words_and_hammers/terms_of_service";

export const legalContent: Record<string, Record<LegalDocType, LegalDoc>> = {
  words_and_hammers: {
    privacy_policy: privacyPolicy,
    terms_of_service: termsOfService,
  },
};

// Kısıt: her oyunun iki yasal belgesi de olmalı; eksikse derleme durur, mağazaya verilmiş
// adreste "bulunamadı" sayfası yayımlanmaz. react-router.config.ts çağırır.
export function assertLegalContentComplete(): void {
  const missing: string[] = [];
  for (const game of games) {
    const docs = legalContent[game.slug];
    for (const docType of legalDocTypes) {
      if (!docs || !docs[docType]) {
        missing.push(`${game.slug}/${docType}`);
      }
    }
  }
  if (missing.length > 0) {
    throw new Error(
      `legal_content.ts is missing content for: ${missing.join(", ")}. ` +
        "Every game in app/data/games.ts must have both privacy_policy and " +
        "terms_of_service entries in app/content/legal_content.ts before " +
        "the site can build.",
    );
  }
}
