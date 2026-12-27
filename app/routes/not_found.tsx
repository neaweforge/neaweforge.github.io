import type { Route } from "./+types/not_found";
import { Localized } from "../components/localized";
import { notFoundCopy } from "../content/site_copy";
import { homePath, mainContentId } from "../lib/paths";
import { buildMeta } from "../lib/seo";
import { usePageTitle } from "../lib/use_page_title";

const title = { en: "404 — Neawe Forge", tr: "404 — Neawe Forge" };
const description = {
  en: "The page you're looking for doesn't exist. Return to the Neawe Forge homepage.",
  tr: "Aradığın sayfa bulunamadı. Neawe Forge ana sayfasına dönebilirsin.",
};

export function meta({ matches }: Route.MetaArgs) {
  return buildMeta({ matches, path: "/404", title: title.en, description: description.en, noindex: true });
}

export default function NotFound() {
  usePageTitle({ title, description });
  return (
    <main className="content" id={mainContentId} tabIndex={-1}>
      <Localized as="h1" className="not_found_title" text={notFoundCopy.title} />
      <a className="back_link" href={homePath}>
        <Localized inline text={notFoundCopy.homePage} before={<><span aria-hidden="true">←</span> </>} />
      </a>
    </main>
  );
}
