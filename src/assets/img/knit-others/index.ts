import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Short sleeve tops": [
        "Knit-Tops,.png",
        "Knit-Tops-Baby.png",
        "Knit-Tops..png",
    ],
    "Tank top": [
        "Knit-Tops.png",
    ],
    "Long sleeve tops": [
        "Knit-Tops-Baby1.png",
        "Knit-Tops-Baby2.png",
        "Knit-Tops-Baby5.png",
        "Knit-Tops-Baby6.png",
        "Knit-Tops-Baby7.png",
    ],
    "Sweatshirt": [
        "Knit-Baby.png",
    ],
    "Jackets": [
        "Knit-Jacket-1.png",
        "Knit-Jacket.png",
    ],
    "Baby set": [
        "Kint-Baby.png",
    ],
    "Ladies": [
        "Kint-Ladies Long.png",
        "Kint-Ladies Longs,.png",
        "Kint-Ladies Longs.png",
    ],
    "Under garments": [
        "Knit - Under Garments.png",
    ],
};

export const knit_others: string[] = sortImages(files, groups, "knit-others");

export default knit_others;
