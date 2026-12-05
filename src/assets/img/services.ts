// Photo for each service, used by the home page service cards and the
// service detail pages.
import production from "./Towels_at_Sewing_floor.jpg.jpeg";
import merchandising from "./Merchandising.jpeg";
import qaQc from "./Sewing_Factory.jpeg";
import knitting from "./knitting.avif";
import embroidery from "./emroidery.avif";
import dyeing from "./Dying_Project.jpeg";
import washing from "./Washing_Factory.jpeg";
import printing from "./printing.avif";
import fabricSourcing from "./Fabric_Sourcing.jpeg";
import researchDevelopment from "./Research_Development.jpeg";
import sampleDevelopment from "./Research_Development2.jpeg";
import {px} from "../../Img/images.tsx";

export const servicePhotos = {
    "fabric-sourcing": fabricSourcing,
    "r-d": researchDevelopment,
    "sample-development": sampleDevelopment,
    merchandising,
    production,
    "qa-and-qc": qaQc,
    knitting,
    embroidery,
    dying: dyeing,
    washing,
    "dying-washing": dyeing,
    printing,
    // No local photo yet: still loaded from Pexels.
    "delivery-and-shipment": px(3057960),
    "trimming-accessories": px(35285958),
} satisfies Record<string, string>;

/** CSS background with the brand gradient underneath as a fallback. */
export const photoBg = (src: string) => `url("${src}"), linear-gradient(135deg, #1B4A72, #00707F)`;
