import {useState} from "react";

type Props = {
    src: string;
    alt: string;
    className?: string;
};

/**
 * A product photo shown whole (never cropped) inside a fixed-size tile with a
 * light backdrop (most product PNGs are transparent cut-outs). It stays hidden
 * until fully downloaded, so a half-loaded image never shows.
 */
export default function ProductImage({src, alt, className = ""}: Props) {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className={`relative h-full w-full bg-slate-100 ${className}`}>
            {!loaded && <div className="absolute inset-0 animate-pulse bg-slate-200"/>}
            <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => setLoaded(true)}
                className={`relative h-full w-full object-contain p-3 transition-[opacity,transform] duration-700 group-hover:scale-105 motion-reduce:transition-none sm:p-4 ${
                    loaded ? "opacity-100" : "opacity-0"
                }`}
            />
        </div>
    );
}
