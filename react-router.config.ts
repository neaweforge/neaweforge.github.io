import type { Config } from "@react-router/dev/config";
import { assertLegalContentComplete } from "./app/content/legal_content";
import { contentPaths } from "./app/lib/paths";

export default {
  // Tamamen statik; GitHub Pages yalnızca dosya sunar.
  ssr: false,
  async prerender() {
    // Yasal belgesi eksik oyun derlemeyi durdurur (legal_content.ts).
    assertLegalContentComplete();

    // Kısıt: /404 hata sayfası olarak derlenir ama contentPaths() listesinde yoktur.
    return [...contentPaths(), "/404"];
  },
} satisfies Config;
