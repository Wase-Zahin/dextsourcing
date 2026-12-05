import {useEffect} from "react";
import {getPageMeta, NOT_FOUND} from "./pages.ts";
import {headTags} from "./head.ts";

function setMeta(key: "name" | "property", id: string, content: string) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${id}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(key, id);
        document.head.appendChild(el);
    }
    el.content = content;
}

/** Keeps <title>, description, canonical, social tags and breadcrumbs in step with the page. */
export function usePageMeta(pathname: string) {
    useEffect(() => {
        const meta = getPageMeta(pathname);
        const notFound = meta === NOT_FOUND;
        const tags = headTags(meta, notFound);

        document.title = meta.title;

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        const breadcrumb = document.getElementById("ld-breadcrumb");
        let hasCanonical = false;
        let hasBreadcrumb = false;

        for (const t of tags) {
            if (t.kind === "meta") {
                setMeta(t.key, t.id, t.content);
            } else if (t.kind === "link") {
                hasCanonical = true;
                if (!canonical) {
                    canonical = document.createElement("link");
                    canonical.rel = "canonical";
                    document.head.appendChild(canonical);
                }
                canonical.href = t.href;
            } else {
                hasBreadcrumb = true;
                let el = breadcrumb;
                if (!el) {
                    el = document.createElement("script");
                    el.id = t.id;
                    el.setAttribute("type", "application/ld+json");
                    document.head.appendChild(el);
                }
                el.textContent = JSON.stringify(t.json);
            }
        }
        if (!hasCanonical) canonical?.remove();
        if (!hasBreadcrumb) breadcrumb?.remove();
    }, [pathname]);
}
