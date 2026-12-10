import { extname } from "node:path";

// An app as readCatalog() of @catenahq/contracts/catalog/read.mjs returns it.
export interface CatalogApp {
  id: string;
  categories: string[];
  en: { display_name: string; summary: string };
  fr: { display_name: string; summary: string };
  logo: { file: string; notice: string | null } | null;
}

// The file name an app's logo is served under, in /catalog-logos/.
export const logoName = (app: CatalogApp) => `${app.id}${extname(app.logo!.file)}`;
