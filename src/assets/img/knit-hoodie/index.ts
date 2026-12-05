import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Zip-up": [
        "Knit - Hoodie.png",
        "Knit-Hoodie.png",
        "14.jpeg",
        "Knit-Hoodie-Baby.png",
    ],
    "Pullover": [
        "Knit-Hoodie1.png",
        "KNit-Hoodie-Baby1.png",
    ],
};

export const knit_hoodie: string[] = sortImages(files, groups, "knit-hoodie");

export default knit_hoodie;
