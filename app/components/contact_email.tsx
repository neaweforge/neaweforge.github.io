import { useSyncExternalStore, type ReactNode } from "react";
import { commonCopy } from "../content/site_copy";
import { contactEmailAddress, mailtoHref } from "../lib/contact";
import { Localized } from "./localized";

interface ContactEmailProps {
  /** E-posta uygulamasında hazır gelen konu satırı. */
  subject?: string;
  className?: string;
  /** Bağlantının metni; verilmezse adresin kendisi. */
  children?: ReactNode;
}

// Neden: değer yalnızca sunucu ile istemci arasında farklıdır, sonra hiç değişmez;
// aboneye haber verilmez, effect de gerekmez.
const neverChanges = () => () => {};
const onClient = () => true;
const onServer = () => false;

// Kısıt: adres yalnızca hydration sonrası birleşir, statik HTML'de bulunmaz.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → İLETİŞİM ADRESİNİN KORUNMASI (Aşama 4)
export function ContactEmail({ subject, className, children }: ContactEmailProps) {
  const hydrated = useSyncExternalStore(neverChanges, onClient, onServer);
  const href = hydrated ? mailtoHref(subject) : undefined;
  const address = hydrated ? contactEmailAddress() : undefined;

  return (
    <a href={href} className={className}>
      {children ?? address ?? <Localized inline text={commonCopy.email} />}
    </a>
  );
}
