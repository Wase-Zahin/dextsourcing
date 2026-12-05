import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Men's - rolled hem": [
        "1.jpeg",
        "2.jpeg",
        "3.jpeg",
        "4.jpeg",
        "5.jpeg",
        "6.jpeg",
        "Denim - Shorts.png",
    ],
    "Men's - relaxed / cargo": [
        "Denim Shorts.png",
        "Denim-Shorts.png",
    ],
    "Ladies": [
        "Denim (1).png",
        "Denim (7).png",
        "Denim (10).png",
        "Denim (20).png",
        "Denim (21).png",
        "Denim (22).png",
        "Denim - Ladies Shorts.png",
        "Denim-Black wash ladies.png",
        "Denim-Ledies Shorts.png",
    ],
    "Ladies - skirts": [
        "Denim-Light wash-Ladies.png",
        "Denim-Lt. wash. Ladies.png",
    ],
};

export const denim_shorts: string[] = sortImages(files, groups, "denim-shorts");

export default denim_shorts;
