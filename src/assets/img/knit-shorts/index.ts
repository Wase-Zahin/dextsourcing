import {sortImages} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// no groups yet: natural filename order (2.jpg before 10.jpg)
export const knit_shorts: string[] = sortImages(files, {}, "knit-shorts");

export default knit_shorts;
