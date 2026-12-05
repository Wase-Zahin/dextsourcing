import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Green": [
        "Knit-Polo Shirt,.png",
        "Knit-Polo..png",
    ],
    "Magenta": [
        "Knit-Polo Shortsleeve.png",
        "Knit-Polo.png",
    ],
    "Tipped collar": [
        "Knit-Polo Shirt.png",
        "Kint-Polo6.png",
    ],
    "White": [
        "Knit-Polo Shortsleev.png",
    ],
};

export const knit_polo: string[] = sortImages(files, groups, "knit-polo");

export default knit_polo;
