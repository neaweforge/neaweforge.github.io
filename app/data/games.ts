export interface LocalizedText {
  en: string;
  tr: string;
}

export interface GameStoreLinks {
  android: string | null;
  ios: string | null;
}

export interface TechBadge {
  label: string;
  url: string;
}

export interface GameScreenshot {
  /** public/ altındaki yol, ör. "/img/words_and_hammers/screenshot_01.webp". */
  src: string;
  alt: LocalizedText;
}

/** Oyun sayfasındaki tek bir özellik: kısa başlık ve birkaç cümle. */
export interface GameFeature {
  title: LocalizedText;
  body: LocalizedText;
}

export interface Game {
  /** Adres parçası, snake_case; oyunun bütün adresleri bundan kurulur. */
  slug: string;
  /** Kartlarda, başlıklarda ve yasal sayfalarda görünen ad. */
  name: string;
  /** Mağazadaki paket adı; yalnızca kayıt, adres olarak kullanılmaz. */
  packageId: string;
  /** Adın altındaki tek cümlelik tanıtım. */
  tagline: LocalizedText;
  /** Oyun kartındaki ve oyun sayfasındaki uzun tanıtım. */
  description: LocalizedText;
  /** Yalnızca oyunun gerçekten yaptığı şeyler; planlanan özellik yazılmaz. */
  features: GameFeature[];
  techStack: TechBadge[];
  /** Gönüllü yapay zekâ notu: oyundaki metnin aynısı, araç adı vermez. Yoksa satır çıkmaz. */
  aiUse?: LocalizedText;
  stores: GameStoreLinks;
  /** Boşsa kartta yer tutucu çerçeve görünür. */
  screenshots: GameScreenshot[];
}

export const games: Game[] = [
  {
    slug: "words_and_hammers",
    name: "Words & Hammers",
    packageId: "com.neaweforge.wordsandhammers",
    tagline: {
      en: "Find the words among the letters, break the ones you don't need, and climb toward your best score step by step.",
      tr: "Harflerin arasından kelimeleri bul, gereksiz harfleri kır, en iyi puanına adım adım ilerle.",
    },
    description: {
      en: "Find the target words among letters that are the same for everyone. Break the letters you don't need with hammers and keep going. Remember: every hammer costs points and every word earns them — the smartest strategy scores the most.",
      tr: "Herkes için aynı olan harflerin arasından istenen kelimeleri bul. Çekiçlerle gereksiz harfleri kır ve ilerle. Unutma: her çekiç puan götürür, her kelime puan getirir. En iyi stratejiyi kuran, en çok puanı kapar.",
    },
    features: [
      {
        title: { en: "Find the words on the board", tr: "Oyun alanında kelimeleri bul" },
        body: {
          en: "Words hide on the grid. Trace one from its first letter to its last, complete it and earn points. Every letter counts.",
          tr: "Kelimeler ızgarada gizli. İlk harften son harfe kadar izini sür, kelimeyi tamamla ve puanı kap. Her harf değerli.",
        },
      },
      {
        title: { en: "Use the hammers", tr: "Çekiçleri kullan" },
        body: {
          en: "Basic or special, it doesn't matter: break the letters you don't need with hammers and open the way to new words. The right hammer, in the right place, at the right moment changes everything.",
          tr: "Basit ya da özel, fark etmez: çekiçlerle gereksiz harfleri kır, yeni kelimelere yol aç. Doğru anda, doğru yerde, doğru çekiç her şeyi değiştirir.",
        },
      },
      {
        title: { en: "Best strategy, highest score", tr: "En iyi strateji, en yüksek puan" },
        body: {
          en: "The right words and the right hammers bring the best result — and the best result takes you one step higher. Every stage's score and stars, and your total Forge Points, build up on your profile.",
          tr: "Doğru kelimeler ve doğru çekiçler en iyi sonucu getirir; en iyi sonuç da seni bir adım yukarı taşır. Her bölümün puanı, yıldızı ve toplam Forge Puanın profilinde birikir.",
        },
      },
    ],
    techStack: [
      { label: "Flutter", url: "https://flutter.dev" },
      { label: "Dart", url: "https://dart.dev" },
      { label: "Flame", url: "https://flame-engine.org" },
    ],
    aiUse: {
      en: "Some images were created with AI tools. AI-assisted coding tools were used in development, and AI-assisted translation for the English texts. Design, decisions, review and testing are the developer's own.",
      tr: "Bazı görseller yapay zekâ araçlarıyla üretildi. Geliştirmede yapay zekâ destekli kodlama araçlarından, İngilizce metinlerde yapay zekâ destekli çeviriden yararlanıldı. Tasarım, kararlar, denetim ve test geliştiriciye aittir.",
    },
    stores: {
      android: "https://play.google.com/store/apps/details?id=com.neaweforge.wordsandhammers",
      // Kısıt: ülke kodlu adres; oyun yalnızca Türkiye'de, ülkesiz kısa biçim 404 veriyor.
      ios: "https://apps.apple.com/tr/app/words-hammers-kelime-oyunu/id6799218627",
    },
    screenshots: [
      {
        src: "/img/words_and_hammers/screenshot_01.webp",
        alt: {
          en: "Gameplay board — tracing a word through a grid of letters.",
          tr: "Oynanış tahtası — harf ızgarasında bir kelimenin izini sürme.",
        },
      },
      {
        src: "/img/words_and_hammers/screenshot_02.webp",
        alt: {
          en: "Stage intro screen with themed level artwork and a start button.",
          tr: "Temalı bölüm görseli ve başlat düğmesiyle bölüm giriş ekranı.",
        },
      },
      {
        src: "/img/words_and_hammers/screenshot_03.webp",
        alt: {
          en: "Hammer shop offering horizontal, vertical and diagonal hammers.",
          tr: "Yatay, dikey ve çapraz çekiçler sunan çekiç dükkânı.",
        },
      },
      {
        src: "/img/words_and_hammers/screenshot_04.webp",
        alt: {
          en: "Player profile showing Forge Points and per-stage statistics.",
          tr: "Forge Puanını ve bölümlere göre istatistikleri gösteren oyuncu profili.",
        },
      },
      {
        src: "/img/words_and_hammers/screenshot_05.webp",
        alt: {
          en: "In-game tutorial welcoming the player and explaining the basics.",
          tr: "Oyuncuyu karşılayan ve temel kuralları anlatan oyun içi eğitim.",
        },
      },
    ],
  },
];
