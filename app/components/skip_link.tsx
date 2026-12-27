import { commonCopy } from "../content/site_copy";
import { mainContentId } from "../lib/paths";
import { Localized } from "./localized";

// Kısıt: belgedeki ilk odaklanabilir öğe olmalı (root.tsx'te Nav'dan önce). Ekran dışına
// transform ile çıkar; display: none odaklanmayı engellerdi.
export function SkipLink() {
  return (
    <a href={`#${mainContentId}`} className="skip_link">
      <Localized inline text={commonCopy.skipToContent} />
    </a>
  );
}
