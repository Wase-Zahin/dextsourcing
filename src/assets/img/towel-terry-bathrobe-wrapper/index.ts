import {sortImages} from "../sortImages";

const files = import.meta.glob<string>("./*.{jpg,jpeg,png,webp,avif}", {
    eager: true,
    import: "default",
});

// no groups yet: natural filename order (2.jpg before 10.jpg)
export const towel_terry_bathrobe_wrapper: string[] = sortImages(files, {}, "towel-others");

export default towel_terry_bathrobe_wrapper;