import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Jackets": [
        "Denim-Ladies Jacket,.png",
        "Denim-Ladies Jacket.png",
    ],
    "Shorts": [
        "Denim - Ladies Shorts.png",
        "Denim-Black wash ladies.png",
        "Denim-Ledies Shorts.png",
    ],
    "Skirts": [
        "Denim-Light wash-Ladies.png",
        "Denim-Lt. wash. Ladies.png",
    ],
    "Kids overalls": [
        "1.jpeg",
        "2.jpeg",
        "3.jpeg",
    ],
};

export const denim_ladies: string[] = sortImages(files, groups, "denim-ladies");

export default denim_ladies;
