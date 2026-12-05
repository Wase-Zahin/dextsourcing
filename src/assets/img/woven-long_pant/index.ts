import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Chino": [
        "Woven- Long Pant- 1.png",
        "Woven-Long Pant-14.png",
        "Woven-Long Trousers.png",
        "Woven-Long Pant-2.png",
        "Woven-Long Pant.06.png",
        "Woven-Long Pant-0101.png",
        "Woven-Long Pant-Baby.png",
        "Woven-Long Pant1.png",
        "Woven-Long Pant-01.png",
        "Woven-Long Pant-02.png",
        "Woven-Long Pant 4.png",
        "Woven-Long 11.png",
        "Woven-Long Pant5.png",
        "Woven-Long Pant-3.png",
        "Woven-Long Pant 08.png",
        "Woven-Long Pant side pocket.png",
        "Woven-Long Pant-010.png",
        "Woven-Long Pant-.png",
    ],
    "Ladies": [
        "Woven-Ladies LOng Pant.png",
    ],
    "Drawstring / jogger": [
        "Woven-Long Pant 10.png",
        "Woven-Long Pant-0102.png",
        "Woven-Long Pant-5.png",
    ],
    "Cargo": [
        "Woven-Cargo Pant.png",
        "Woven-Long Pant 12.png",
        "Woven-Long Pant 18.png",
        "Woven-Long Pant.png",
        "Woven-Long Pant-09.png",
        "Woven-Long Pant-001.png",
        "Woven-Long Pant-05.png",
        "Woven-Long-6.png",
    ],
    "Workwear": [
        "Woven Trouser,.png",
        "Woven-Trouser..png",
        "Woven-Long Pant Baby.png",
        "Woven-Long Panyt.png",
        "Woven-Pant.png",
        "Woven- Workwear Trouser.png",
    ],
};

export const woven_long_pant: string[] = sortImages(files, groups, "woven-long_pant");

export default woven_long_pant;
