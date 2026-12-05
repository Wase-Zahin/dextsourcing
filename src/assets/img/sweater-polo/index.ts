import {type ImageGroups, sortImages} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Plain": [
        "Sweater - Polo.png",
        "Sweater- Polos.png",
        "Sweater-Polos.png",
        "Sweater-Polosss.png",
    ],
    "Striped": [
        "Sweater -V-Neck ShortSleeve .png",
        "Sweater-Poloss.png",
        "Sweater Polo.png",
    ],
};

export const sweater_polo: string[] = sortImages(files, groups, "sweater-polo");

export default sweater_polo;