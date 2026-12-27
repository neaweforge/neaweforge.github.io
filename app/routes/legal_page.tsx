import { Link } from "react-router";
import type { Route } from "./+types/legal_page";
import { games } from "../data/games";
import { legalContent } from "../content/legal_content";
import { isLegalDocType, legalDocTypes, type LegalDocType } from "../content/legal_types";
import { commonCopy, legalDocNames, legalPageCopy } from "../content/site_copy";
import { withEmailSlots } from "../content/legal_email_slots";
import { LegalDocView } from "../components/legal_doc_view";
import { Localized, bilingualLabel } from "../components/localized";
import { legalPath, mainContentId, pathSegments } from "../lib/paths";
import { buildMeta } from "../lib/seo";
import { usePageTitle } from "../lib/use_page_title";
import "../styles/legal.css";

// Neden: belge bulunamazsa listeler ayrışmıştır; mağazaya verilmiş adreste boş sayfa
// yayımlanmaz, derleme durur.
export function loader({ request }: Route.LoaderArgs) {
  const [gameSlug = "", docSegment = ""] = pathSegments(request.url);
  const game = games.find((g) => g.slug === gameSlug);
  const docType = isLegalDocType(docSegment) ? docSegment : undefined;
  const found = game && docType ? legalContent[game.slug]?.[docType] : undefined;
  if (!game || !docType || !found) {
    throw new Error(`legal_page: no legal document for "${gameSlug}/${docSegment}" (routes.ts and legal_content.ts drifted apart).`);
  }
  // Kısıt: adres görünümde değil burada ayıklanır; loader'ın dönüşü HTML'e ve _.data'ya yazılır.
  // bkz. NFDS neaweforgecom/nfsite_architecture.md → İLETİŞİM ADRESİNİN KORUNMASI (Aşama 4)
  return { game, docType, doc: withEmailSlots(found) };
}

// Açıklama belge türüne göre kurulur; yeni oyun ek metin istemez.
function legalDescription(docType: LegalDocType, gameName: string): { en: string; tr: string } {
  if (docType === "privacy_policy") {
    return {
      en: `Privacy Notice (privacy policy) for ${gameName} — how Neawe Forge processes your personal data.`,
      tr: `${gameName} Aydınlatma Metni (gizlilik politikası) — Neawe Forge kişisel verilerinizi nasıl işliyor.`,
    };
  }
  return {
    en: `Terms of Service for ${gameName} — the rules for using the app, from Neawe Forge.`,
    tr: `${gameName} Kullanım Koşulları — uygulamayı kullanırken geçerli olan kurallar.`,
  };
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  if (!loaderData) return [];
  const { game, docType, doc } = loaderData;
  return buildMeta({
    matches,
    path: legalPath(game.slug, docType),
    title: `${game.name} — ${doc.en.headerSub}`,
    description: legalDescription(docType, game.name).en,
  });
}

export default function LegalPage({ loaderData }: Route.ComponentProps) {
  const { game, docType, doc } = loaderData;

  usePageTitle({
    title: { en: `${game.name} — ${doc.en.headerSub}`, tr: `${game.name} — ${doc.tr.headerSub}` },
    description: legalDescription(docType, game.name),
  });

  return (
    <main className="legal_page" id={mainContentId} tabIndex={-1}>
      <header className="legal_header">
        <Localized as="div" className="header_eyebrow" text={legalPageCopy.eyebrow} />
        <h1>
          {game.name}
          {/* Neden: belge türü <h1> öğesinin erişilebilir adına girer; görünen .header_sub
              aynı şeyi iki kez okutmasın diye aria-hidden. */}
          <span className="sr_only en_content"> — {doc.en.headerSub}</span>
          <span className="sr_only tr_content"> — {doc.tr.headerSub}</span>
        </h1>
        <div className="header_rule" />
        <p className="header_sub en_content" aria-hidden="true">
          {doc.en.headerSub}
        </p>
        <p className="header_sub tr_content" aria-hidden="true">
          {doc.tr.headerSub}
        </p>
      </header>

      <nav className="tabs_nav" aria-label={bilingualLabel(legalPageCopy.tabsLabel)}>
        {legalDocTypes.map((tab) => (
          <Link
            key={tab}
            className={`tab_btn${tab === docType ? " active" : ""}`}
            to={legalPath(game.slug, tab)}
            aria-current={tab === docType ? "page" : undefined}
          >
            <Localized inline text={legalDocNames[tab]} />
          </Link>
        ))}
      </nav>

      <div className="content" id="top" tabIndex={-1}>
        <div className="en_content">
          <LegalDocView doc={doc} lang="en" content={doc.en} />
        </div>
        <div className="tr_content">
          <LegalDocView doc={doc} lang="tr" content={doc.tr} />
        </div>
        <a className="back_to_top" href="#top">
          <Localized inline text={commonCopy.backToTop} before={<><span aria-hidden="true">↑</span> </>} />
        </a>
      </div>
    </main>
  );
}
