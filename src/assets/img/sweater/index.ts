import {type ImageGroups, sortImages} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Cardigan": [
        "Sweater Baby..png",
        "Sweater Baby.png",
        "Sweater-Baby.png",
        "Sweater-Baby1.png",
        "Sweater Baby Hoodie.png",
    ],
    "Pullover": [
        "Sweater- Baby Long.s.png",
        "Sweater- Baby.png",
    ],
};

export const sweater: string[] = sortImages(files, groups, "sweater");

export default sweater;