import {absoluteUrl, DEFAULT_IMAGE, type PageMeta, SITE_NAME} from "./pages.ts";

/**
 * The per-page <head> tags, as plain data. Rendered to HTML at build time
 * (vite.config.ts) and applied to the live document on navigation (usePageMeta).
 */
export type HeadTag =
    | { kind: "meta"; key: "name" | "property"; id: string; content: string }
    | { kind: "link"; rel: string; href: string }
    | { kind: "jsonld"; id: string; json: unknown };

export function headTags(meta: PageMeta, notFound = false): HeadTag[] {
    const url = absoluteUrl(meta.path);
    const image = absoluteUrl(DEFAULT_IMAGE);
    const tags: HeadTag[] = [
        {kind: "meta", key: "name", id: "description", content: meta.description},
        {kind: "meta", key: "name", id: "robots", content: notFound ? "noindex, follow" : "index, follow, max-image-preview:large"},
        {kind: "meta", key: "property", id: "og:type", content: meta.path === "/" ? "website" : "article"},
        {kind: "meta", key: "property", id: "og:site_name", content: SITE_NAME},
        {kind: "meta", key: "property", id: "og:title", content: meta.title},
        {kind: "meta", key: "property", id: "og:description", content: meta.description},
        {kind: "meta", key: "property", id: "og:url", content: url},
        {kind: "meta", key: "property", id: "og:image", content: image},
        {kind: "meta", key: "property", id: "og:image:width", content: "1200"},
        {kind: "meta", key: "property", id: "og:image:height", content: "630"},
        {kind: "meta", key: "property", id: "og:locale", content: "en_US"},
        {kind: "meta", key: "name", id: "twitter:card", content: "summary_large_image"},
        {kind: "meta", key: "name", id: "twitter:title", content: meta.title},
        {kind: "meta", key: "name", id: "twitter:description", content: meta.description},
        {kind: "meta", key: "name", id: "twitter:image", content: image},
    ];
    if (!notFound) tags.push({kind: "link", rel: "canonical", href: url});
    if (meta.crumbs?.length) {
        tags.push({
            kind: "jsonld",
            id: "ld-breadcrumb",
            json: {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [{name: "Home", path: "/"}, ...meta.crumbs].map((c, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: c.name,
                    item: absoluteUrl(c.path),
                })),
            },
        });
    }
    return tags;
}

const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** HTML for the build: <title> plus every tag, one per line. */
export function renderHead(meta: PageMeta, notFound = false): string {
    const lines = [`<title>${esc(meta.title)}</title>`];
    for (const t of headTags(meta, notFound)) {
        if (t.kind === "meta") lines.push(`<meta ${t.key}="${t.id}" content="${esc(t.content)}"/>`);
        else if (t.kind === "link") lines.push(`<link rel="${t.rel}" href="${esc(t.href)}"/>`);
        else lines.push(`<script type="application/ld+json" id="${t.id}">${JSON.stringify(t.json).replace(/</g, "\\u003c")}</script>`);
    }
    return lines.join("\n    ");
}
