import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Kids": [
        "1.jpeg",
        "2.jpeg",
        "3.jpeg",
        "4.jpeg",
        "5.jpeg",
        "6.jpeg",
        "7.jpeg",
        "8.jpeg",
        "9.jpeg",
        "10.jpeg",
    ],
    "Light wash": [
        "Denim (2).png",
        "Denim (9).png",
        "Denim (12).png",
        "Denim (13).png",
        "Denim (15).png",
        "Denim (16).png",
        "Denim (24).png",
        "Denim-Acid wash.png",
        "Denim-Light Wash.png",
        "Denim Pant,.png",
        "Denim Pant.png",
    ],
    "Medium wash": [
        "Denim (3).png",
        "Denim (4).png",
        "Denim (5).png",
        "Denim (8).png",
        "Denim (19).png",
        "Denim (23).png",
        "Denim Long Pant.png",
    ],
    "Dark wash": [
        "Denim (6).png",
        "Denim (14).png",
        "Denim (25).png",
    ],
    "Black / grey": [
        "Denim (11).png",
        "Denim (17).png",
        "Denim (18).png",
        "Denim Black Long.png",
        "Denim-Black Long Pant.png",
    ],
};

export const denim_long_pant: string[] = sortImages(files, groups, "denim-long_pant");

export default denim_long_pant;
