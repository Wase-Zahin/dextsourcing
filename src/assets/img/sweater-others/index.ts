import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Short sleeve polo - plain": [
        "Sweater - Polo.png",
        "Sweater- Polos.png",
        "Sweater-Polos.png",
        "Sweater-Polosss.png",
    ],
    "Short sleeve - striped": [
        "Sweater -V-Neck ShortSleeve .png",
        "Sweater-Shortssleeve polo.png",
        "Sweater-Poloss.png",
        "Sweater Polo.png",
    ],
    "Crew neck pullover": [
        "Sweater 1.png",
        "Sweater 2.png",
        "Sweater 3.png",
        "Sweater-1.png",
        "Sweater-RoundNeck.png",
        "Sweater-Roundneck,.png",
        "Sweater-15.png",
    ],
    "V-neck": [
        "Sweater-Vneck.png",
    ],
    "High neck": [
        "Sweater-Highneck,.png",
        "Sweater-Highneck.png",
    ],
    "Cardigan": [
        "Sweater Round.png",
        "Sweater- Cardigan.png",
        "Sweater-V.png",
    ],
    "Zip-front": [
        "Sweater-6.png",
        "Sweater-Front Zipper.png",
    ],
    "Hoodie": [
        "Sweater-Hoodie.png",
        "Sweater.png",
    ],
    "Ladies / kids": [
        "Sweaters.png",
        "Sweater-Set.png",
    ],
};

export const sweater_others: string[] = sortImages(files, groups, "sweater-others");

export default sweater_others;
