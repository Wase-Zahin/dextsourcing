import {sortImages} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// no groups yet: natural filename order (2.jpg before 10.jpg)
export const towel_terry_kitchen: string[] = sortImages(files, {}, "towel-terry_kitchen");

export default towel_terry_kitchen;
