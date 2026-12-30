# 🔥 neaweforge.com

**Neawe Forge'un resmî sitesi: stüdyo, oyunlar ve yasal belgeler.**

[English summary](#-english)

![Site](https://img.shields.io/badge/site-neaweforge.com-f2822e)
![Yayın](https://img.shields.io/badge/yay%C4%B1n-GitHub%20Pages-0F1923)
![Lisans](https://img.shields.io/badge/lisans-%C3%B6zel-red)

---

## ⚖️ Lisans

**Telif hakkı © 2025-2027 Sait Kaplan / Neawe Forge. Bütün hakları saklıdır.**

Bu proje açık kaynak **değildir**. Repoyu görmek ya da klonlamak, herhangi bir parçasını kullanma, kopyalama, değiştirme, dağıtma ya da sahiplenme hakkı **vermez**. Tam metin: [`LICENSE`](./LICENSE).

---

## 🌐 Nedir?

Neawe Forge'u ve oyunlarını tanıtan, iki dilli, tamamen statik bir site: [neaweforge.com](https://neaweforge.com).

| Sayfa | Adres |
| --- | --- |
| Ana sayfa | [`/`](https://neaweforge.com/) |
| Oyun | [`/words_and_hammers/`](https://neaweforge.com/words_and_hammers/) |
| Aydınlatma Metni | [`/words_and_hammers/privacy_policy/`](https://neaweforge.com/words_and_hammers/privacy_policy/) |
| Kullanım Koşulları | [`/words_and_hammers/terms_of_service/`](https://neaweforge.com/words_and_hammers/terms_of_service/) |

Yasal belgelerin adresleri mağaza kayıtlarında yazılıdır, değiştirilmez.

---

## ✨ Özellikler

- **Ana sayfa:** oyunlar, duyurular, stüdyo ve iletişim.
- **Oyun sayfası:** ekran görüntüsü galerisi, özellikler, resmî mağaza rozetleri, yasal belgeler.
- **Dil ve tema:** Türkçe ve İngilizce; koyu, açık ya da cihazın ayarı.
- **Gizlilik:** yazı tipleri siteden sunulur, dışarıdan kaynak yüklenmez.

---

## 🧱 Teknoloji

Paketlerin sürümleri [`package.json`](./package.json) dosyasındadır.

| Katman | Seçim |
| --- | --- |
| Arayüz | **React** · **TypeScript** |
| Yönlendirme | **React Router** (framework mode), `ssr: false` ve ön derleme |
| Derleme | **Vite** |
| Yayın | **GitHub Actions** ve **GitHub Pages** |

Çalışan bir sunucu yoktur: derleme her sayfayı gerçek bir HTML dosyası olarak üretir.

---

## 🗂️ Klasörler

```text
app/
├─ root.tsx        sayfa iskeleti, açılış betiği, ortak stiller
├─ routes.ts       route'lar; games.ts dosyasından üretilir
├─ routes/         ana sayfa, oyun sayfası, yasal sayfa, 404
├─ components/     üst bar, alt bilgi, oyun kartı, galeri, rozetler, yasal belge
├─ content/        arayüz metinleri ve yasal belgeler, TR ve EN
├─ data/           oyunlar ve duyurular; ikisinin de tek kaynağı
├─ fonts/          Cinzel, Jost ve lisansları
├─ lib/            adresler, dil ve tema, meta etiketleri, iletişim
└─ styles/         sayfa ve bileşen stilleri; değerler tokens.css dosyasında
public/            olduğu gibi yayımlanan dosyalar: görseller, ikonlar, CNAME
scripts/           derleme sonrası işler (404.html, sitemap.xml) ve yorum bekçisi
```

Projenin kılavuzu (mimari, kurallar, kurulum) bu repoda değil, NFDS reposunun `neaweforgecom/` klasöründedir.

---

## 🚀 Başlangıç

**Gerekenler:** Node.js ve npm. Yayında kullanılan Node sürümü [`deploy.yml`](./.github/workflows/deploy.yml) → `node-version` satırındadır.

```bash
npm install         # ilk kurulumda
npm run dev         # http://localhost:5173, yalnızca bu bilgisayardan açılır
npm run typecheck   # tip denetimi
npm run lint        # ESLint ve yorum bekçisi
npm run build       # yayına giden dosyalar: build/client/
```

### Yeni Oyun

1. `app/data/games.ts` dosyasına oyunun kaydı eklenir.
2. `app/content/<slug>/` klasöründe `privacy_policy.ts` ve `terms_of_service.ts` yazılır, `app/content/legal_content.ts` dosyasına bağlanır.

Adresler, ana sayfadaki kart ve site haritası kendiliğinden oluşur. Yasal belgesi eksik oyun derlemeyi durdurur.

### Yeni Duyuru

`app/data/announcements.ts` dosyasının en üstüne tek kayıt eklenir.

---

## 📦 Yayın

`main` dalına her push siteyi yayımlar: tip denetimi, lint, derleme, GitHub Pages. İlk ikisinden biri hata verirse yayın durur.

---

## 🔐 Güvenlik

- Repoda sır bulunmaz; site ortam değişkeni okumaz.
- Açık bulan, issue açmadan [support@neaweforge.com](mailto:support@neaweforge.com) adresine yazar.

---

## 👤 Künye

**Geliştirici** · Sait Kaplan  
**Stüdyo** · [Neawe Forge](https://github.com/neaweforge)

**Kaynaklar** ·
[React](https://react.dev) ·
[React Router](https://reactrouter.com) ·
[Vite](https://vite.dev) ·
[Cinzel ve Jost](./app/fonts)

---

## 🌍 English

**neaweforge.com** is the official website of Neawe Forge, an independent game studio: a fully static, bilingual (Turkish and English) site built with React, TypeScript, React Router and Vite, and published on GitHub Pages.

**License:** Copyright © 2025-2027 Sait Kaplan / Neawe Forge. All rights reserved. This is **not** an open-source project: viewing or cloning this repository grants no right to use, copy, modify or redistribute any part of it. Full terms in [`LICENSE`](./LICENSE).

**Run:** `npm install`, then `npm run dev`.
