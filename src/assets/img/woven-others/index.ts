import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Baby rompers": [
        "WOven Set-35.png",
        "Woven  Set-30.png",
        "Woven Baby Coverall Set1.png",
        "Woven Set-26.png",
        "Woven Set-29.png",
        "Woven Coverall Set.png",
    ],
    "Baby dresses": [
        "Woven Set-34.png",
        "Woven Set-36.png",
        "Woven Set-39.png",
        "Woven-Tops-Baby3.png",
    ],
    "Baby tops": [
        "Woven-Tops-Baby.png",
    ],
    "Kids sets": [
        "Woven Set-31.png",
        "Woven Set-3.png",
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
    "Bottoms": [
        "Woven-Trouser-1.png",
    ],
    "Workwear": [
        "Woven - CoverAll Workwear.png",
        "Woven - Workwear.png",
    ],
};

export const woven_others: string[] = sortImages(files, groups, "woven-others");

export default woven_others;
