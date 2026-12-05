import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Short sleeve - solid": [
        "Woven Shortsleeve Shirt.png",
        "Woven-Shirt-01.png",
        "Woven-Shirt-1.png",
        "Woven-Shirt6.png",
        "Woven-Shirt-12.png",
    ],
    "Short sleeve - camp collar": [
        "Woven-Shirt-06.png",
        "Woven-Shirt-10..png",
        "Woven-Shirt-5.png",
        "Woven-Shirt-6.png",
    ],
    "Short sleeve - printed": [
        "Woven Shirt..png",
        "Woven-Shirt-10.png",
        "Woven-Shirts.,.png",
    ],
    "Long sleeve - casual / dress": [
        "Woven Shirt.png",
        "Woven-SHirt-15.png",
        "Woven-Shirts.png",
        "Woven Shirt,.png",
        "Woven-Shirt long.png",
        "Woven-Shirt,.png",
    ],
    "Long sleeve - flannel / check": [
        "Woven-Shirt.png",
        "Woven-Shirt-3.png",
        "Woven-SHirt-Baby.png",
    ],
    "Long sleeve - overshirt": [
        "1.png",
        "Woven-Shirt.6.png",
        "Woven-Shir.png",
        "Woven-Shirt1.png",
    ],
};

export const woven_shirt: string[] = sortImages(files, groups, "woven-shirt");

export default woven_shirt;
