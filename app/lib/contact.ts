import { siteConfig } from "./site_config";

// Kısıt: birleştirme yalnızca çağrı anında; modül düzeyinde yapılırsa adres pakete sızar.
export function contactEmailAddress(): string {
  const { user, domain } = siteConfig.contactEmail;
  return `${user}@${domain}`;
}

export function mailtoHref(subject?: string): string {
  const base = `mailto:${contactEmailAddress()}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
