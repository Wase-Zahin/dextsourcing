import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Short sleeve - graphic crew neck": [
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
        "11.jpeg",
        "12.jpeg",
        "13.jpeg",
        "14.jpeg",
        "15.jpeg",
        "16.jpeg",
        "17.jpeg",
        "18.jpeg",
        "19.jpeg",
        "26.jpeg",
    ],
    "Short sleeve - V-neck": [
        "22.jpeg",
        "23.jpeg",
        "24.jpeg",
        "25.jpeg",
    ],
    "Tank top": [
        "20.jpeg",
        "21.jpeg",
    ],
    "Short sleeve - plain": [
        "KNit-Tshirt 12.png",
        "KNit-Tshirt10.png",
        "Knit-Tshirt 5.png",
        "Knit-Tshirt,.png",
        "Knit-Tshirt.png",
        "Knit-Tshirts.png",
    ],
    "Short sleeve - printed / tie-dye": [
        "Knit-Tshirt 3.png",
        "Knit-Tshirt11.png",
        "Knit-Tshirt 4.png",
        "Knit-Tshirt 8.png",
        "Knit-Tshirt1.png",
        "Knit-Tshirt2.png",
        "Knit-Tshirt7.png",
        "Knit-Tshirt 6.png",
        "Knit-Tshirt 9.png",
        "Knit-Tshirt5.png",
        "Knit-Tshirt3.png",
    ],
    "Short sleeve - striped": [
        "Knit-Tshirt 11.png",
    ],
    "Polo": [
        "Knit-Polo.png",
    ],
    "Long sleeve - plain": [
        "Kint-Tshirtlong3.png",
        "Knit-T-Shirt 1.png",
        "Knit-Tshirtlong1.png",
        "Kint-Tshirtlong4.png",
    ],
    "Long sleeve - striped": [
        "Knit-T-shirt 2.png",
        "Knit-Tshirt long.png",
        "Knit-Tshirtlong2.png",
    ],
    "Baby - short sleeve": [
        "Knit-Tshirt-Baby1.png",
        "Knit-Tshirt-Baby2.png",
    ],
    "Baby - long sleeve": [
        "Knit-Tshirt-Baby.png",
        "Knit-Tshirt-Baby5.png",
    ],
};

export const knit_tshirt: string[] = sortImages(files, groups, "knit-tshirt");

export default knit_tshirt;
