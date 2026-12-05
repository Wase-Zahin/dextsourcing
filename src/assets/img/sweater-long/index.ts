import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Crew neck": [
        "Sewater-Longs.png",
        "Sweater-Longs.png",
        "Sweater-long6.png",
    ],
    "Quarter zip": [
        "LongSleeve Sweater.png",
        "Sweater-Long's.png",
        "Sweater-Longs,.png",
    ],
    "Button mock neck": [
        "Sweater- LongSleeve.png",
        "Sweaters-Long's.png",
        "Sweaters-Longs.png",
        "Sweater - Longs.png",
    ],
    "Cardigan": [
        "Sweater-LongSleeves.png",
    ],
    "Patterned / colour block": [
        "Sweater Longsleeve.png",
        "Sweaters-Long.S.png",
        "Sweaters-l.sleeve.png",
    ],
};

export const sweater_long: string[] = sortImages(files, groups, "sweater-long");

export default sweater_long;
