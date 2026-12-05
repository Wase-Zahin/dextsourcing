import {type ImageGroups, sortImages} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Long sleeve - crew neck": [
        "Sewater-Longs.png",
        "Sweater-Longs.png",
        "Sweater-long6.png",
        "Sweater 1.png",
        "Sweater 2.png",
        "Sweater 3.png",
        "Sweater-1.png",
        "Sweater-RoundNeck.png",
        "Sweater-Roundneck,.png",
        "Sweater-15.png",
    ],
    "Long sleeve - quarter zip": [
        "LongSleeve Sweater.png",
        "Sweater-Long's.png",
        "Sweater-Longs,.png",
    ],
    "Long sleeve - button mock neck": [
        "Sweater- LongSleeve.png",
        "Sweaters-Long's.png",
        "Sweaters-Longs.png",
        "Sweater - Longs.png",
    ],
    "V-neck": [
        "Sweater-Vneck.png",
    ],
    "High neck": [
        "Sweater-Highneck,.png",
        "Sweater-Highneck.png",
    ],
    "Cardigan": [
        "Sweater-LongSleeves.png",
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
    "Patterned / colour block": [
        "Sweater Longsleeve.png",
        "Sweaters-Long.S.png",
        "Sweaters-l.sleeve.png",
    ],
    "Ladies": [
        "Sweaters.png",
    ],
    "Baby - cardigan": [
        "Sweater Baby..png",
        "Sweater Baby.png",
        "Sweater-Baby.png",
        "Sweater-Baby1.png",
        "Sweater Baby Hoodie.png",
    ],
    "Baby - pullover": [
        "Sweater- Baby Long.s.png",
        "Sweater- Baby.png",
    ],
};

export const sweater: string[] = sortImages(files, groups, "sweater");

export default sweater;