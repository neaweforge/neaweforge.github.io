import type { Game } from "../data/games";
import { absoluteUrl, gamePath, homePath } from "./paths";

// Kısıt: sameAs yok; stüdyonun kendi hesabı yok, kişisel hesap yazmak yanlış beyan olur.
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Neawe Forge",
    url: absoluteUrl(homePath),
    // Kısıt: Google bu alanda .ico kabul etmez.
    logo: absoluteUrl("/icon_512.png"),
  };
}

function operatingSystems(game: Game): string | undefined {
  const systems: string[] = [];
  if (game.stores.android) systems.push("Android");
  if (game.stores.ios) systems.push("iOS");
  return systems.length > 0 ? systems.join(", ") : undefined;
}

interface SoftwareApplicationSchema {
  "@context": string;
  "@type": string;
  name: string;
  applicationCategory: string;
  description: string;
  url: string;
  operatingSystem?: string;
  installUrl?: string;
}

// Kısıt: yalnızca games.ts'teki veriyle kurulur; karşılığı olmayan alan tahmin edilmez, atlanır.
export function softwareApplicationJsonLd(game: Game): SoftwareApplicationSchema {
  const schema: SoftwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: game.name,
    applicationCategory: "GameApplication",
    description: game.description.en,
    url: absoluteUrl(gamePath(game.slug)),
  };

  const os = operatingSystems(game);
  if (os) schema.operatingSystem = os;

  const installUrl = game.stores.android ?? game.stores.ios;
  if (installUrl) schema.installUrl = installUrl;

  return schema;
}
