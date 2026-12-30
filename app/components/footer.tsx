import { storeCopy } from "../content/site_copy";
import { ContactEmail } from "./contact_email";
import { Localized } from "./localized";

// Kısıt: stüdyonun sosyal medya hesabı yok, tek iletişim yolu e-posta. Marka satırını
// mağazalar rozetin kullanıldığı her yerde ister (store_buttons.tsx).
export function Footer() {
  return (
    <footer>
      <div className="footer_inner">
        <div>© 2025-2027 Neawe Forge</div>
        <ContactEmail />
        <Localized className="footer_trademarks" text={storeCopy.trademarks} />
      </div>
    </footer>
  );
}
