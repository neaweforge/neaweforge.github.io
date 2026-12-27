import { settingsCopy } from "../content/site_copy";
import { useThemeLang } from "../lib/theme_lang_context";
import { Localized, bilingualLabel } from "./localized";

// Nav'da iki kez çizilir: masaüstünde barın içinde, dar ekranda menü panelinde.
export function SettingsControls() {
  const { theme, lang, setTheme, setLang } = useThemeLang();

  return (
    <>
      <div className="settings_group">
        <span className="settings_label">
          <Localized inline text={settingsCopy.language} />
        </span>
        <div className="settings_buttons">
          <button
            type="button"
            className={`ctrl_btn${lang === "auto" ? " active" : ""}`}
            aria-pressed={lang === "auto"}
            onClick={() => setLang("auto")}
            title={bilingualLabel(settingsCopy.autoLang)}
          >
            Auto
          </button>
          <button
            type="button"
            className={`ctrl_btn${lang === "en" ? " active" : ""}`}
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={`ctrl_btn${lang === "tr" ? " active" : ""}`}
            aria-pressed={lang === "tr"}
            onClick={() => setLang("tr")}
          >
            TR
          </button>
        </div>
      </div>
      <div className="settings_group">
        <span className="settings_label">
          <Localized inline text={settingsCopy.theme} />
        </span>
        <div className="settings_buttons">
          <button
            type="button"
            className={`ctrl_btn${theme === "auto" ? " active" : ""}`}
            aria-pressed={theme === "auto"}
            onClick={() => setTheme("auto")}
            title={bilingualLabel(settingsCopy.autoTheme)}
          >
            Auto
          </button>
          <button
            type="button"
            className={`ctrl_btn ctrl_icon${theme === "dark" ? " active" : ""}`}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme("dark")}
            title={bilingualLabel(settingsCopy.dark)}
            aria-label={bilingualLabel(settingsCopy.dark)}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
          <button
            type="button"
            className={`ctrl_btn ctrl_icon${theme === "light" ? " active" : ""}`}
            aria-pressed={theme === "light"}
            onClick={() => setTheme("light")}
            title={bilingualLabel(settingsCopy.light)}
            aria-label={bilingualLabel(settingsCopy.light)}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4.5" />
              <line x1="12" y1="1.5" x2="12" y2="3.8" />
              <line x1="12" y1="20.2" x2="12" y2="22.5" />
              <line x1="4.9" y1="4.9" x2="6.5" y2="6.5" />
              <line x1="17.5" y1="17.5" x2="19.1" y2="19.1" />
              <line x1="1.5" y1="12" x2="3.8" y2="12" />
              <line x1="20.2" y1="12" x2="22.5" y2="12" />
              <line x1="4.9" y1="19.1" x2="6.5" y2="17.5" />
              <line x1="17.5" y1="6.5" x2="19.1" y2="4.9" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
