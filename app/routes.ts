import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { legalDocTypes } from "./content/legal_types";
import { games } from "./data/games";
import { gameRouteId, legalRouteId } from "./lib/paths";

// Kısıt: her gerçek sayfa için düz route; dinamik parça bilinmeyen adresi ve /404'ü de yakalar.
// bkz. NFDS neaweforgecom/nfsite_architecture.md → ROUTE HARİTASI
export default [
  index("routes/home.tsx"),
  ...games.flatMap((game) => [
    route(game.slug, "routes/game_page.tsx", { id: gameRouteId(game.slug) }),
    ...legalDocTypes.map((docType) =>
      route(`${game.slug}/${docType}`, "routes/legal_page.tsx", { id: legalRouteId(game.slug, docType) }),
    ),
  ]),
  route("*", "routes/not_found.tsx"),
] satisfies RouteConfig;
