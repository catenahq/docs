import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import type { APIRoute, GetStaticPaths } from "astro";
import { readCatalog } from "@catenahq/contracts/catalog/read.mjs";
import { logoName, type CatalogApp } from "../../catalog";

// Serves the logo of each catalog app that has one, for the catalog page.
export const getStaticPaths = (async () => {
  const apps: CatalogApp[] | null = await readCatalog();
  return (apps ?? [])
    .filter((app) => app.logo)
    .map((app) => ({ params: { file: logoName(app) }, props: { path: app.logo!.file } }));
}) satisfies GetStaticPaths;

const types: Record<string, string> = { ".png": "image/png", ".svg": "image/svg+xml" };

export const GET: APIRoute = async ({ props }) =>
  new Response(await readFile(props.path), {
    headers: { "Content-Type": types[extname(props.path)] ?? "application/octet-stream" },
  });
