import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { navCopy } from "../content/site_copy";
import { brandEmblemSmall, homePath, homeSectionPath, type HomeSection } from "../lib/paths";
import { Localized, bilingualLabel } from "./localized";
import { SettingsControls } from "./settings_controls";

const navSections: HomeSection[] = ["games", "announcements", "studio", "contact"];

function SectionLinks({ onNavigate }: { onNavigate?: () => void }) {
  return navSections.map((section) => (
    <Link key={section} className="nav_link" to={homeSectionPath(section)} onClick={onNavigate}>
      <Localized inline text={navCopy[section]} />
    </Link>
  ));
}

export function Nav() {
  const [panelOpen, setPanelOpen] = useState(false);
  const panelWrapRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!panelOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!panelWrapRef.current?.contains(event.target as Node)) {
        setPanelOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanelOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [panelOpen]);

  return (
    <nav className="nav" aria-label={bilingualLabel(navCopy.mainLabel)}>
      <Link to={homePath} className="nav_logo">
        <img className="nav_emblem" src={brandEmblemSmall} alt="" width={32} height={32} decoding="async" />
        <span>
          Neawe <span className="forge">Forge</span>
        </span>
      </Link>
      <span className="nav_divider" />
      <div className="nav_center">
        <SectionLinks />
      </div>
      <div className="nav_right">
        <div className="settings_inline">
          <SettingsControls />
        </div>
        {/* Neden: dar ekranda her şey tek düğmenin arkasında; sabit bar her sayfada tek satır kalır. */}
        <div className="menu_wrap" ref={panelWrapRef}>
          <button
            ref={toggleRef}
            type="button"
            className="menu_toggle"
            aria-expanded={panelOpen}
            aria-controls="nav_menu_panel"
            aria-label={bilingualLabel(navCopy.menuLabel)}
            onClick={() => setPanelOpen((open) => !open)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d={panelOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
          {panelOpen && (
            <div id="nav_menu_panel" className="menu_panel">
              <div className="menu_links">
                <SectionLinks onNavigate={() => setPanelOpen(false)} />
              </div>
              <SettingsControls />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
