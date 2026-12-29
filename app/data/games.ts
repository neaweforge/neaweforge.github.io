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
  /** Koyu temada gösterilen dosya; public/ altındaki yol. */
  dark: string;
  /** Aynı ekranın açık temadaki hâli. */
  light: string;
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
  /** Yapay zekâ künyesi: oyundaki metnin aynısı, araçların adıyla. Yoksa satır çıkmaz. */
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
    // Kısıt: İngilizcede araçların marka kuralındaki ifadeler aynen kalır.
    aiUse: {
      en: "Game logo: Created with Grok. Avatars and stage illustrations: Images created with ChatGPT. The game was developed with Claude Code (Anthropic), an AI-assisted coding tool. AI-assisted translation was used for the English texts. Design, decisions, review and testing are the developer's own.",
      tr: "Oyunun logosu Grok ile, avatarlar ve bölüm illüstrasyonları ChatGPT ile oluşturuldu. Oyunun kodu, yapay zekâ destekli kodlama aracı Claude Code (Anthropic) ile geliştirildi. İngilizce metinlerde yapay zekâ destekli çeviriden yararlanıldı. Tasarım, kararlar, denetim ve test geliştiriciye aittir.",
    },
    stores: {
      android: "https://play.google.com/store/apps/details?id=com.neaweforge.wordsandhammers",
      // Kısıt: ülke kodlu adres; oyun yalnızca Türkiye'de, ülkesiz kısa biçim 404 veriyor.
      ios: "https://apps.apple.com/tr/app/words-hammers-kelime-oyunu/id6799218627",
    },
    screenshots: [
      {
        dark: "/img/words_and_hammers/screenshot_01_dark.webp",
        light: "/img/words_and_hammers/screenshot_01_light.webp",
        alt: {
          en: "Find the word: tracing the word KİTAP through the letters on the board.",
          tr: "Kelimeyi bul: tahtadaki harflerin arasında KİTAP kelimesinin izi sürülüyor.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_02_dark.webp",
        light: "/img/words_and_hammers/screenshot_02_light.webp",
        alt: {
          en: "Break the extra letters: a simple hammer breaks a letter for minus ten points.",
          tr: "Fazla harfi kır: basit çekiç bir harfi eksi on puana kırıyor.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_03_dark.webp",
        light: "/img/words_and_hammers/screenshot_03_light.webp",
        alt: {
          en: "Strike with the right hammer: a special hammer aims at five letters in a plus shape.",
          tr: "Doğru çekiçle vur: özel çekiç artı biçiminde beş harfe nişan alıyor.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_04_dark.webp",
        light: "/img/words_and_hammers/screenshot_04_light.webp",
        alt: {
          en: "Collect the stars: a stage finished with three stars and 260 points.",
          tr: "Yıldızları topla: üç yıldız ve 260 puanla biten bir bölüm.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_05_dark.webp",
        light: "/img/words_and_hammers/screenshot_05_light.webp",
        alt: {
          en: "Discover new stages: the home screen with the underwater stage up next.",
          tr: "Yeni bölümler keşfet: ana sayfada sıradaki bölüm, Su Altı.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_06_dark.webp",
        light: "/img/words_and_hammers/screenshot_06_light.webp",
        alt: {
          en: "Earn new hammers: the shop, where hammers are bought with emeralds.",
          tr: "Yeni çekiçler kazan: zümrütle çekiç alınan dükkân.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_07_dark.webp",
        light: "/img/words_and_hammers/screenshot_07_light.webp",
        alt: {
          en: "Polish your profile: avatar, Forge Points, stars and hammer collection.",
          tr: "Profilini parlat: avatar, Forge Puanı, yıldızlar ve çekiç envanteri.",
        },
      },
      {
        dark: "/img/words_and_hammers/screenshot_08_dark.webp",
        light: "/img/words_and_hammers/screenshot_08_light.webp",
        alt: {
          en: "Choose your theme: the settings screen, half dark and half light.",
          tr: "Kendi temanı seç: yarısı koyu, yarısı açık ayarlar ekranı.",
        },
      },
    ],
  },
];
