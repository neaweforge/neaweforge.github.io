import { useEffect, useRef } from "react";
import type { LegalBlock, LegalDoc, LegalDocLanguageContent } from "../content/legal_types";
import { legalPageCopy } from "../content/site_copy";
import { contactEmailAddress, mailtoHref } from "../lib/contact";

// Kısıt: dangerouslySetInnerHTML yalnızca app/content/ altındaki kendi metnimizle güvenlidir;
// kullanıcı girdisi ya da API yanıtı gelecekse önce temizleyici (sanitizer) eklenir.
// bkz. NFDS neaweforgecom/nfsite_quick_context.md → GÜVENLİK NOTU

function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "subtitle":
      return <h3 className="sub_title" dangerouslySetInnerHTML={{ __html: block.html }} />;
    case "paragraph":
      return <p dangerouslySetInnerHTML={{ __html: block.html }} />;
    case "list":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );
    case "table":
      return (
        <table className="legal_table">
          {block.headers && (
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} data-label={block.headers?.[cellIndex]} dangerouslySetInnerHTML={{ __html: cell }} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "info":
      return <div className="info_box" dangerouslySetInnerHTML={{ __html: block.html }} />;
    case "warn":
      return (
        <div className="warn_box">
          <div className="warn_title">{block.title}</div>
          <p dangerouslySetInnerHTML={{ __html: block.html }} />
        </div>
      );
  }
}

interface LegalDocViewProps {
  doc: LegalDoc;
  lang: "en" | "tr";
  content: LegalDocLanguageContent;
}

export function LegalDocView({ doc, lang, content }: LegalDocViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Kısıt: bağımlılık dizisi bilerek yok. React 19 her yeniden çizimde HTML'i baştan yazar,
  // dil değişince adres silinirdi; yalnızca boş slotlar doldurulur.
  // bkz. NFDS neaweforgecom/nfsite_architecture.md → İLETİŞİM ADRESİNİN KORUNMASI (Aşama 4)
  useEffect(() => {
    const slots = rootRef.current?.querySelectorAll<HTMLSpanElement>(".email_slot:empty");
    slots?.forEach((slot) => {
      const link = document.createElement("a");
      link.href = mailtoHref();
      link.textContent = contactEmailAddress();
      slot.replaceChildren(link);
    });
  });

  return (
    <div className="legal_doc" data-version={doc.version} ref={rootRef}>
      <div className="doc_header">
        <div className="doc_title">
          {content.docTitleLine1}
          <br />
          <span>{content.docTitleLine2}</span>
        </div>
        <dl className="doc_meta">
          <dt>{legalPageCopy.version[lang]}</dt>
          <dd>{doc.version}</dd>
          <dt>{legalPageCopy.lastUpdated[lang]}</dt>
          <dd>{content.lastUpdated}</dd>
          <dt>{legalPageCopy.developer[lang]}</dt>
          <dd>{doc.developer}</dd>
          <dt>{legalPageCopy.application[lang]}</dt>
          <dd>{doc.application}</dd>
        </dl>
      </div>
      {content.sections.map((section) => {
        const isHeavy = section.blocks.some((block) => block.kind === "table" || block.kind === "list");
        return (
          <div className={`legal_section${isHeavy ? " legal_section_heavy" : ""}`} key={section.number}>
            <h2 className="section_title">
              <span className="section_num">{section.number}</span>
              {section.title}
            </h2>
            {section.blocks.map((block, blockIndex) => (
              <LegalBlockView key={blockIndex} block={block} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
