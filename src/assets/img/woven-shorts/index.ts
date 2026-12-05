import {sortImages, type ImageGroups} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// Same kind of product stays together: groups show in this order,
// photos not listed here are shown at the end.
const groups: ImageGroups = {
    "Chino / flat front": [
        "WOven-Shorts-03.png",
        "Woven-SHorts2.png",
        "Woven-SHorts7.png",
        "Woven-Shorts-.png",
        "Woven-Shorts-01.png",
        "Woven-Shorts-02.png",
        "Woven-Shorts-04.png",
        "Woven-Shorts-05.png",
        "Woven-Shorts-07.png",
        "Woven-Shorts-14.png",
        "Woven-Shorts..png",
        "Woven-Shorts.png",
        "Woven-Shorts12.png",
        "Woven-Shorts3.png",
        "Woven-Shorts5.png",
        "Woven-Shorts6.png",
    ],
    "Pull-on / drawstring": [
        "Woven Shorts 10.png",
        "Woven-SHorts4.png",
        "Woven-SHorts8.png",
        "Woven-Short-09.png",
        "Woven-Shorts 23.png",
        "Woven-Shorts-010.png",
        "Woven-Shorts-011.png",
        "Woven-Shorts-06.png",
        "Woven-Shorts-1.png",
        "Woven-Shorts-12.png",
        "Woven-Shorts-15.png",
        "Woven-Shorts-2.png",
        "Woven-Shorts-5.png",
        "Woven-Shorts-9.png",
        "Woven-Shrts-02.png",
    ],
    "Striped / printed drawstring": [
        "Woven-Shorts06..png",
        "Woven-Shorts15.png",
        "Woven-Printed Shorts.png",
        "Woven-Shorts-Striped.png",
    ],
    "Cargo": [
        "Woven- Cargo Shorts.png",
        "Woven-SHorts-3.png",
        "Woven-Shorts 10.png",
        "Woven-Shorts-01010.png",
        "Woven-Shorts-06..png",
        "Woven-Shorts-11.png",
        "Woven-Shorts1.png",
        "Woven-Shorts-4.png",
        "Woven-Shorts-6.png",
        "Woven-Shorts010.png",
        "Woven-Shortss.png",
        "Woven- Shorts.png",
    ],
    "Swim / board shorts": [
        "Woven-SHort-10.png",
        "Woven-Shorts,..png",
        "Woven-Sweem Short.png",
        "Woven-Sweem Shorts.png",
    ],
    "Kids": [
        "Woven-Shorts-10.png",
    ],
};

export const woven_shorts: string[] = sortImages(files, groups, "woven-shorts");

export default woven_shorts;
