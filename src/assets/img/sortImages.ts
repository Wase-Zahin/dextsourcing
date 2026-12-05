/**
 * Orders a folder's images so that the same kind of product shows together.
 *
 * `groups` maps a group label (only for readability) to the filenames in that
 * group. Groups are shown in the order they are written, and files inside a
 * group in the order they are listed. Any file not listed (e.g. a newly added
 * photo) is shown after all groups, in natural filename order. In dev mode a
 * warning names unlisted files and listed names that no longer exist, so the
 * lists are easy to keep up to date.
 */
export type ImageGroups = Record<string, string[]>;

const natural = (a: string, b: string) => a.localeCompare(b, undefined, {numeric: true});

export function sortImages(files: Record<string, string>, groups: ImageGroups = {}, folder = ""): string[] {
    const rank = new Map<string, number>();
    let i = 0;
    for (const names of Object.values(groups)) for (const name of names) rank.set(name, i++);

    const entries = Object.entries(files).map(([path, src]) => ({name: path.split("/").pop()!, src}));

    if (import.meta.env.DEV && rank.size > 0) {
        const present = new Set(entries.map((e) => e.name));
        const unlisted = entries.filter((e) => !rank.has(e.name)).map((e) => e.name);
        const missing = [...rank.keys()].filter((n) => !present.has(n));
        if (unlisted.length) console.warn(`[${folder}] images not in any group (shown last):`, unlisted);
        if (missing.length) console.warn(`[${folder}] grouped images that don't exist:`, missing);
    }

    return entries
        .sort((a, b) => (rank.get(a.name) ?? Infinity) - (rank.get(b.name) ?? Infinity) || natural(a.name, b.name))
        .map((e) => e.src);
}
