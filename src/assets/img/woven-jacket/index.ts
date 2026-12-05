import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Harrington / zip-front": [
        "1.png",
        "Woven-Jacket-1.png",
        "Woven-Jacket-2.png",
        "Woven-Jacket-01.png",
        "Woven-Jacket-4.png",
    ],
    "Bomber": [
        "Woven-Jacket-5.png",
        "Woven-Jacket-3.png",
    ],
    "Padded / quilted": [
        "Woven-Jacket-6.png",
        "Woven-Jacket1.png",
    ],
    "Hooded parka": [
        "Woven-Jacket Long.png",
    ],
    "Shirt jacket": [
        "Woven-Jacket shirt.png",
    ],
    "Kids jackets": [
        "Woven-Hoodie-Baby.png",
        "Woven-Hoodie.png",
        "Woven-Sewatshirt-Baby.png",
    ],
    "Vests": [
        "Woven-Vest-Baby.png",
        "Woven-Vest..png",
        "Woven-Vest.png",
    ],
    "Hi-vis workwear": [
        "Woven- Workwear Jacket.png",
    ],
};

export const woven_jacket: string[] = sortImages(files, groups, "woven-jacket");

export default woven_jacket;
