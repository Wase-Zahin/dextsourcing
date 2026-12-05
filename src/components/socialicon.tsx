import type {CSSProperties} from "react";
import linkedin from "../assets/img/social/linkedin.svg";
import facebook from "../assets/img/social/facebook.svg";
import instagram from "../assets/img/social/instagram.svg";

// Brand icons: Font Awesome Free (CC BY 4.0), https://fontawesome.com
const ICONS = {linkedin, facebook, instagram};

export type SocialName = keyof typeof ICONS;

/**
 * A social logo drawn in the current text colour (the SVG is used as a mask),
 * so it follows the link's colour and hover state like the text beside it.
 */
export default function SocialIcon({name, size = 16, className = ""}: {
    name: SocialName;
    size?: number;
    className?: string;
}) {
    const url = `url("${ICONS[name]}")`;
    const style: CSSProperties = {
        width: size,
        height: size,
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
    };
    return <span aria-hidden className={`inline-block shrink-0 bg-current ${className}`} style={style}/>;
}
