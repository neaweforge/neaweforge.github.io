export const THEME_KEY = "nf_theme";
export const LANG_KEY = "nf_lang";

export type Theme = "auto" | "dark" | "light";
export type Lang = "auto" | "en" | "tr";

const themes: readonly Theme[] = ["auto", "dark", "light"];
const langs: readonly Lang[] = ["auto", "en", "tr"];

export function isTheme(value: string): value is Theme {
  return (themes as readonly string[]).includes(value);
}

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

export function readStoredTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY);
  return stored !== null && isTheme(stored) ? stored : "auto";
}

export function readStoredLang(): Lang {
  const stored = localStorage.getItem(LANG_KEY);
  return stored !== null && isLang(stored) ? stored : "auto";
}

export function effectiveLang(lang: Lang, navigatorLanguage: string): "en" | "tr" {
  if (lang !== "auto") return lang;
  return navigatorLanguage.toLowerCase().startsWith("tr") ? "tr" : "en";
}

// Neden: asıl kaynak localStorage'dır; React durumuna kopyalanmaz, useSyncExternalStore ile okunur.

const listeners = new Set<() => void>();

export function subscribeThemeLang(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit(): void {
  for (const listener of listeners) listener();
}

export function storeTheme(next: Theme): void {
  localStorage.setItem(THEME_KEY, next);
  document.documentElement.setAttribute("data-theme", next);
  emit();
}

export function storeLang(next: Lang): void {
  localStorage.setItem(LANG_KEY, next);
  // Kısıt: içeriğin görünürlüğü html[lang] değerine bağlıdır (base.css), body sınıfına değil.
  document.documentElement.lang = effectiveLang(next, navigator.language);
  emit();
}

// Neden: ön derlemede localStorage yok; değerler statik <html> ile aynı ki hydration uyuşsun.
export function serverTheme(): Theme {
  return "auto";
}

export function serverLang(): Lang {
  return "auto";
}

// Neden: <head> içinde ilk çizimden önce çalışır; tema ve dil titremeden uygulanır.
// Kısıt: import edemez, yukarıdaki mantıkla elle eş tutulur; <body> daha yok, yalnızca <html>'e dokunur.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → UYGULAMA GÖRÜNÜMÜ
export const themeLangBootScript = `(function () {
  var query = new URLSearchParams(location.search);
  var inApp = query.get("view") === "app";
  var asked = function (name, allowed) {
    var value = inApp ? query.get(name) : null;
    return allowed.indexOf(value) === -1 ? null : value;
  };
  var theme = asked("theme", ["dark", "light"]) || localStorage.getItem(${JSON.stringify(THEME_KEY)}) || "auto";
  var lang = asked("lang", ["en", "tr"]) || localStorage.getItem(${JSON.stringify(LANG_KEY)}) || "auto";
  if (inApp) document.documentElement.setAttribute("data-view", "app");
  document.documentElement.setAttribute("data-theme", theme);
  var effective = lang === "auto" ? (navigator.language.toLowerCase().indexOf("tr") === 0 ? "tr" : "en") : lang;
  document.documentElement.lang = effective;
})();`;
