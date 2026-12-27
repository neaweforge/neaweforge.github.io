// Derleme sonrası: 404.html kopyası, CNAME ve .nojekyll denetimi, kullanılmayan yedek sayfanın silinmesi.
import { access, copyFile, constants } from "node:fs/promises";
import { rm } from "node:fs/promises";

const outDir = "build/client";

async function exists(path) {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

const notFoundSrc = `${outDir}/404/index.html`;
const notFoundDest = `${outDir}/404.html`;

if (!(await exists(notFoundSrc))) {
  throw new Error(`postbuild: beklenen dosya yok: ${notFoundSrc}`);
}
await copyFile(notFoundSrc, notFoundDest);
console.log(`postbuild: ${notFoundSrc} -> ${notFoundDest} kopyalandı`);

// Kısıt: yalnızca public/ → build/client/ kopyasını denetler, yayına giden paketi değil.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → İSTEK YAŞAM DÖNGÜSÜ (Build Zamanı — Sunucu Çalışma Zamanı YOK)
for (const required of [`${outDir}/CNAME`, `${outDir}/.nojekyll`]) {
  if (!(await exists(required))) {
    throw new Error(`postbuild: kritik dosya build çıktısında yok: ${required}`);
  }
  console.log(`postbuild: doğrulandı — ${required}`);
}

const spaFallback = `${outDir}/__spa-fallback.html`;
if (await exists(spaFallback)) {
  await rm(spaFallback);
  console.log(`postbuild: ${spaFallback} kaldırıldı (kullanılmıyor)`);
}
