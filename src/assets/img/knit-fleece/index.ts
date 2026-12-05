import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Jackets": [
        "10.jpeg",
        "11.jpeg",
        "9.jpeg",
        "14.jpeg",
        "15.jpeg",
    ],
    "Sets": [
        "2.jpeg",
        "3.jpeg",
        "5.jpeg",
    ],
    "Pants": [
        "1.jpeg",
        "4.jpeg",
        "6.jpeg",
        "7.jpeg",
        "8.jpeg",
    ],
    "Dress": [
        "12.jpeg",
    ],
};

export const knit_fleece: string[] = sortImages(files, groups, "knit-fleece");

export default knit_fleece;
