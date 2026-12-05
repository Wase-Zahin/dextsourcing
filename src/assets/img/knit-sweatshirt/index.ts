import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Crew neck": [
        "Knit-Men_s_Sweatshirt Longsleeve.png",
        "Knit-Men_s_Sweatshirt_2.png",
        "Knit-Men_s_Sweatshirt_3.png",
        "Knit-Men_s_Sweatshirt_4.png",
        "Knit-Sweatshirt 1.png",
        "Knit-Sweatshirt.png",
    ],
    "Button-front": [
        "Knit-Sweatshirt6.png",
    ],
    "Kids zip-front": [
        "KNit-Sweatshirt1.png",
        "Knit-Sweateshirt-Baby.png",
    ],
    "Kids fleece jackets": [
        "10.jpeg",
        "11.jpeg",
        "9.jpeg",
        "15.jpeg",
    ],
    "Kids shirt jacket": [
        "Knit-Sweatshirt-Baby2.png",
    ],
};

export const knit_sweatshirt: string[] = sortImages(files, groups, "knit-sweatshirt");

export default knit_sweatshirt;
