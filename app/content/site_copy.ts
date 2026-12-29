import type { LocalizedText } from "../data/games";
import type { LegalDocType } from "./legal_types";

// Kısıt: arayüz metni JSX'e yazılmaz; iki dil yan yana burada durur, <Localized> çizer.

export const commonCopy = {
  skipToContent: { en: "Skip to content", tr: "İçeriğe geç" },
  email: { en: "Email", tr: "E-posta" },
  backToTop: { en: "Back to top", tr: "Başa dön" },
} satisfies Record<string, LocalizedText>;

export const navCopy = {
  games: { en: "Games", tr: "Oyunlar" },
  // Neden: masaüstü barında İngilizce için yer az; "Announcements" yerine kısa "News".
  announcements: { en: "News", tr: "Duyurular" },
  studio: { en: "Studio", tr: "Stüdyo" },
  contact: { en: "Contact", tr: "İletişim" },
  mainLabel: { en: "Main navigation", tr: "Ana gezinme" },
  menuLabel: { en: "Menu", tr: "Menü" },
} satisfies Record<string, LocalizedText>;

export const settingsCopy = {
  language: { en: "Language", tr: "Dil" },
  theme: { en: "Theme", tr: "Tema" },
  autoLang: { en: "Browser language", tr: "Tarayıcının dili" },
  autoTheme: { en: "Device theme", tr: "Cihazın teması" },
  dark: { en: "Dark", tr: "Koyu" },
  light: { en: "Light", tr: "Açık" },
} satisfies Record<string, LocalizedText>;

export const heroCopy = {
  badge: { en: "Independent Game Studio", tr: "Bağımsız Oyun Stüdyosu" },
  slogan: { en: "Forged with love. Played with joy.", tr: "Sevgiyle dövüldü, keyifle oynanır." },
  description: {
    en: "A small, independent studio making games with persistence and passion. We build fun, educational and simple games for multiple platforms. Our first game, Words & Hammers, is available on the App Store and Play Store. Give it a try!",
    tr: "Oyunlarını azim ve tutkuyla yapan küçük, bağımsız bir stüdyo. Birden çok platform için eğlenceli, eğitici ve sade oyunlar geliştiriyoruz. İlk oyunumuz Words & Hammers, App Store ve Play Store'da. Mutlaka dene!",
  },
  primaryCta: { en: "Explore the game", tr: "Oyunu keşfet" },
  secondaryCta: { en: "Get in touch", tr: "Bize ulaş" },
} satisfies Record<string, LocalizedText>;

export const gamesCopy = {
  eyebrow: { en: "Games", tr: "Oyunlar" },
  title: { en: "What we're forging", tr: "Neler dövüyoruz" },
  soon: { en: "Coming soon", tr: "Yakında" },
  screenshotSoon: { en: "Screenshots coming soon", tr: "Ekran görüntüleri hazırlanıyor" },
  viewGame: { en: "See the game", tr: "Oyuna göz at" },
} satisfies Record<string, LocalizedText>;

export const gamePageCopy = {
  backToGames: { en: "All games", tr: "Tüm oyunlar" },
  featuresTitle: { en: "How it plays", tr: "Nasıl oynanır" },
  screenshotsTitle: { en: "Screenshots", tr: "Ekran görüntüleri" },
  availability: { en: "Where can I download it?", tr: "Nereden indirebilirim?" },
  availabilityIntro: {
    en: "You can get our game on both iOS and Android.",
    tr: "Oyunumuzu hem iOS'ta hem Android'de indirebilirsin.",
  },
  legalTitle: { en: "Legal documents", tr: "Yasal belgeler" },
  legalIntro: {
    en: "You can find the game's legal documents here.",
    tr: "Oyunun yasal belgelerine buradan ulaşabilirsin.",
  },
  techDetailsTitle: { en: "Technical details", tr: "Teknik ayrıntılar" },
} satisfies Record<string, LocalizedText>;

export const legalDocNames: Record<LegalDocType, LocalizedText> = {
  privacy_policy: { en: "Privacy Notice", tr: "Aydınlatma Metni" },
  terms_of_service: { en: "Terms of Service", tr: "Kullanım Koşulları" },
};

export const legalPageCopy = {
  eyebrow: { en: "Neawe Forge · Legal Documents", tr: "Neawe Forge · Yasal Belgeler" },
  tabsLabel: { en: "Legal document tabs", tr: "Yasal belge sekmeleri" },
  version: { en: "Version", tr: "Sürüm" },
  lastUpdated: { en: "Last updated", tr: "Son güncelleme" },
  developer: { en: "Developer", tr: "Geliştirici" },
  application: { en: "Application", tr: "Uygulama" },
} satisfies Record<string, LocalizedText>;

export const notFoundCopy = {
  title: { en: "404 — Page not found", tr: "404 — Sayfa bulunamadı" },
  homePage: { en: "Home page", tr: "Ana sayfa" },
} satisfies Record<string, LocalizedText>;

export const galleryCopy = {
  stripLabel: { en: "Screenshots", tr: "Ekran görüntüleri" },
  pagesLabel: { en: "Screenshot pages", tr: "Ekran görüntüsü sayfaları" },
  dialogLabel: { en: "Enlarged screenshot", tr: "Büyütülmüş ekran görüntüsü" },
  previous: { en: "Previous screenshot", tr: "Önceki ekran görüntüsü" },
  next: { en: "Next screenshot", tr: "Sonraki ekran görüntüsü" },
  enlarge: { en: "Enlarge screenshot", tr: "Ekran görüntüsünü büyüt" },
  close: { en: "Close", tr: "Kapat" },
} satisfies Record<string, LocalizedText>;

export const announcementsCopy = {
  eyebrow: { en: "News", tr: "Duyurular" },
  title: { en: "From the forge", tr: "Ocaktan haberler" },
} satisfies Record<string, LocalizedText>;

export const studioCopy = {
  eyebrow: { en: "Studio", tr: "Stüdyo" },
  title: { en: "Small by design", tr: "Bilerek küçük" },
  body: {
    en: "Founded on July 3, 2025, Neawe Forge is a small game and app studio that started with one person. Our goal is to bring you games that are fun and just as educational. We'd rather release a few things we're proud of than many we're not — every screen and every animation is made with care.",
    tr: "Neawe Forge, 3 Temmuz 2025'te tek kişiyle yola çıkan küçük bir oyun ve uygulama geliştirme stüdyosu. Hedefimiz, eğlenceli ve bir o kadar da eğitici oyunları seninle buluşturmak. Gurur duymadığımız çok oyun yerine, az ama değerli işler çıkarmayı seçiyoruz; her ekranı ve her animasyonu özenle düşünüyoruz.",
  },
  // Stüdyonun kendi varlığının yapay zekâ künyesi; oyununki games.ts'te (aiUse).
  aiUse: {
    en: "The Neawe Forge emblem was created with Google Gemini.",
    tr: "Neawe Forge amblemi Google Gemini ile oluşturuldu.",
  },
} satisfies Record<string, LocalizedText>;

export const contactCopy = {
  eyebrow: { en: "Contact", tr: "İletişim" },
  title: { en: "Say hello", tr: "Merhaba de" },
  body: {
    en: "Got a question, a suggestion or a complaint, or just want to say hi? Write to us — a real person reads every message.",
    tr: "Sorun, önerin ya da eleştirin mi var, yoksa sadece selam mı vermek istiyorsun? Bize yaz; her mesajı gerçek bir insan okuyor.",
  },
  emailCta: { en: "Email us", tr: "E-posta gönder" },
} satisfies Record<string, LocalizedText>;

// Kısıt: alt metinler resmî rozetin yazısıdır; marka satırını mağazalar rozetle birlikte ister.
export const storeCopy = {
  appStoreBadge: { en: "Download on the App Store", tr: "App Store'dan İndirin" },
  googlePlayBadge: { en: "Get it on Google Play", tr: "Google Play'den indirin" },
  trademarks: {
    en: "Apple, the Apple logo and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC.",
    tr: "Apple, Apple logosu ve App Store, Apple Inc.'in ABD'de ve diğer ülkelerde tescilli ticari markalarıdır. Google Play ve Google Play logosu, Google LLC'nin ticari markalarıdır.",
  },
} satisfies Record<string, LocalizedText>;
