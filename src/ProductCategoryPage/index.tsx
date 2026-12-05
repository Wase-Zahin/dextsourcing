import {useCallback, useEffect, useMemo, useState} from "react";
import {createPortal} from "react-dom";
import {Link, useParams} from "react-router-dom";
import {ArrowLeft, ChevronLeft, ChevronRight, X} from "lucide-react";
import PageHeader from "../components/pageheader.tsx";
import {Reveal} from "../components/reveal.tsx";
import {getProduct} from "../components/site.ts";
import ProductImage from "../components/productimage.tsx";
import {px} from "../Img/images.tsx";

import {knit_tshirt} from "../assets/img/knit-tshirt";
import {knit_polo} from "../assets/img/knit-polo";
import {knit_others} from "../assets/img/knit-others";
import {knit_hoodie} from "../assets/img/knit-hoodie";
import {knit_trouser} from "../assets/img/knit-trouser";
import {knit_sweatshirt} from "../assets/img/knit-sweatshirt";
import {knit_shorts} from "../assets/img/knit-shorts";

import {woven_shirt} from "../assets/img/woven-shirt";
import {woven_jacket} from "../assets/img/woven-jacket";
import {woven_long_pant} from "../assets/img/woven-long_pant";
import {woven_shorts} from "../assets/img/woven-shorts";

import {sweater} from "../assets/img/sweater";
import {sweater_polo} from "../assets/img/sweater-polo";

import {denim_jacket} from "../assets/img/denim-jacket";
import {denim_long_pant} from "../assets/img/denim-long_pant";
import {denim_shorts} from "../assets/img/denim-shorts";
import {denim_shirt} from "../assets/img/denim-shirt";

import {towel_terry_kitchen} from "../assets/img/towel-terry_kitchen";
import {towel_bed_spread} from "../assets/img/towel-bed_spread";
import {towel_terry} from "../assets/img/towel-terry";
import {towel_hammam_turkish} from "../assets/img/towel-hammam-turkish";
import {towel_special_finished} from "../assets/img/towel-special-finished";
import {towel_terry_bathrobe_wrapper} from "../assets/img/towel-terry-bathrobe-wrapper";
import {towel_terry_beach} from "../assets/img/towel-terry-beach";
import {towel_terry_nursery_kids} from "../assets/img/towel-terry-nursery-kids";

import {comboSets} from "../assets/img/sets";

type Group = {
    id: string;
    label: string;
    images: string[];
    kind: "category" | "set";
};

// Display names for the category slugs used in set folder names.
const CATEGORY_NAMES: Record<string, string> = {
    knit: "Knit",
    woven: "Woven",
    sweater: "Sweater",
    denim: "Denim",
};

// Add more groups/categories here as you add image folders.
const galleries: Record<string, { label: string; images: string[] }[]> = {
    knit: [
        {label: "T-shirts", images: knit_tshirt},
        {label: "Polo", images: knit_polo},
        {label: "Hoodie", images: knit_hoodie},
        {label: "Sweatshirt", images: knit_sweatshirt},
        {label: "Trouser", images: knit_trouser},
        {label: "Shorts", images: knit_shorts},
        {label: "Tops", images: knit_others},
    ],
    woven: [
        {label: "Long Pant", images: woven_long_pant},
        {label: "Shorts", images: woven_shorts},
        {label: "Jacket", images: woven_jacket},
        {label: "Shirt", images: woven_shirt},
    ],
    sweater: [
        {label: "Sweater", images: sweater},
        {label: "Sweater Polo", images: sweater_polo},
    ],
    denim: [
        {label: "Long Pant", images: denim_long_pant},
        {label: "Shorts", images: denim_shorts},
        {label: "Jacket", images: denim_jacket},
        {label: "Shirt", images: denim_shirt},
    ],
    "hometextile-other": [
        {label: "Terry Towel", images: towel_terry},
        {label: "Hammam Turkish", images: towel_hammam_turkish},
        {label: "Terry Bathrobe Wrapper", images: towel_terry_bathrobe_wrapper},
        {label: "Terry Beach", images: towel_terry_beach},
        {label: "Terry Kitchen", images: towel_terry_kitchen},
        {label: "Terry Nursery Kids", images: towel_terry_nursery_kids},
        {label: "Special Finished Towel", images: towel_special_finished},
        {label: "Bed Spread", images: towel_bed_spread},
    ],
};

// Own groups of a category + every combo set that includes this category.
function getGroups(slug?: string): Group[] {
    if (!slug) return [];

    const own: Group[] = (galleries[slug] ?? []).map((g) => ({
        id: `cat:${g.label}`,
        label: g.label,
        images: g.images,
        kind: "category",
    }));

    const sets: Group[] = comboSets
        .filter((s) => s.categories.includes(slug))
        .map((s) => ({
            id: `set:${s.id}`,
            label: s.categories.map((c) => CATEGORY_NAMES[c] ?? c).join(" + "),
            images: s.images,
            kind: "set",
        }));

    return [...own, ...sets];
}

/** Full-size photo that only appears once completely loaded (no half-drawn image). */
function LightboxImage({src, alt}: { src: string; alt: string }) {
    const [loaded, setLoaded] = useState(false);
    return (
        <>
            {!loaded && (
                <div
                    className="absolute h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white"
                    aria-hidden
                />
            )}
            <img
                src={src}
                alt={alt}
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => setLoaded(true)}
                onClick={(e) => e.stopPropagation()}
                className={`max-h-[85vh] max-w-[calc(100vw-7rem)] bg-slate-100 object-contain p-4 transition-opacity duration-300 sm:p-6 ${
                    loaded ? "opacity-100" : "opacity-0"
                }`}
            />
        </>
    );
}

const ALL = "all";
const ALL_SETS = "sets";

export default function ProductPage() {
    const {slug} = useParams();
    const product = getProduct(slug);

    const groups = useMemo(() => getGroups(slug), [slug]);
    const categoryGroups = useMemo(() => groups.filter((g) => g.kind === "category"), [groups]);
    const setGroups = useMemo(() => groups.filter((g) => g.kind === "set"), [groups]);

    const [active, setActive] = useState<string>(ALL);
    const [lightbox, setLightbox] = useState<number | null>(null);

    const images = useMemo(() => {
        let selected = groups;
        if (active === ALL_SETS) selected = setGroups;
        else if (active !== ALL) selected = groups.filter((g) => g.id === active);
        return selected.flatMap((g) => g.images.map((src) => ({src, label: g.label})));
    }, [groups, setGroups, active]);

    const total = groups.reduce((n, g) => n + g.images.length, 0);
    const setsTotal = setGroups.reduce((n, g) => n + g.images.length, 0);

    useEffect(() => {
        setActive(ALL);
        setLightbox(null);
    }, [slug]);

    const close = useCallback(() => setLightbox(null), []);
    const prev = useCallback(
        () => setLightbox((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
        [images.length],
    );
    const next = useCallback(
        () => setLightbox((i) => (i === null ? i : (i + 1) % images.length)),
        [images.length],
    );

    // Warm up the neighbouring photos so the arrows switch without a wait.
    useEffect(() => {
        if (lightbox === null || images.length < 2) return;
        for (const d of [1, -1]) {
            const img = new Image();
            img.src = images[(lightbox + d + images.length) % images.length].src;
        }
    }, [lightbox, images]);

    useEffect(() => {
        if (lightbox === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [lightbox, close, prev, next]);

    if (!product) {
        return (
            <section className="bg-white py-32 text-center">
                <h1 className="font-['Playfair_Display',serif] text-3xl font-bold text-[#1B4A72]">Product not found</h1>
                <Link to="/products" className="mt-6 inline-block font-semibold text-[#00707F]">
                    Back to products
                </Link>
            </section>
        );
    }

    const tabClass = (isActive: boolean, tone: "navy" | "teal") => {
        const activeBg = tone === "navy" ? "bg-[#1B4A72] text-white" : "bg-[#00707F] text-white";
        const idle =
            tone === "navy"
                ? "bg-slate-100 text-[#1B4A72] hover:bg-slate-200"
                : "border border-[#00707F]/40 bg-white text-[#00707F] hover:bg-[#00707F]/10";
        return `px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors ${isActive ? activeBg : idle}`;
    };

    return (
        <>
            <PageHeader
                title={product.title}
                photo={px(product.photo)}
                subtitle={product.tagline}
                crumbs={[{label: "Products", to: "/products"}, {label: product.title}]}
            />

            <section className="bg-white py-16 lg:py-24">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    {total === 0 ? (
                        <p className="py-20 text-center text-slate-500">Photos for this category are coming soon.</p>
                    ) : (
                        <>
                            {groups.length > 1 && (
                                <div className="mb-10 space-y-4">
                                    <div className="flex flex-wrap justify-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setActive(ALL)}
                                            className={tabClass(active === ALL, "navy")}
                                        >
                                            All <span className="opacity-60">({total})</span>
                                        </button>
                                        {categoryGroups.map((g) => (
                                            <button
                                                key={g.id}
                                                type="button"
                                                onClick={() => setActive(g.id)}
                                                className={tabClass(active === g.id, "navy")}
                                            >
                                                {g.label} <span className="opacity-60">({g.images.length})</span>
                                            </button>
                                        ))}
                                    </div>

                                    {setGroups.length > 0 && (
                                        <div className="flex flex-wrap items-center justify-center gap-3">
                                            <span
                                                className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                                                Sets
                                            </span>
                                            {setGroups.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => setActive(ALL_SETS)}
                                                    className={tabClass(active === ALL_SETS, "teal")}
                                                >
                                                    All Sets <span className="opacity-60">({setsTotal})</span>
                                                </button>
                                            )}
                                            {setGroups.map((g) => (
                                                <button
                                                    key={g.id}
                                                    type="button"
                                                    onClick={() => setActive(g.id)}
                                                    className={tabClass(active === g.id, "teal")}
                                                >
                                                    {g.label} <span className="opacity-60">({g.images.length})</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                                {images.map((img, i) => (
                                    <Reveal as="li" key={img.src} delay={(i % 4) * 60}>
                                        <button
                                            type="button"
                                            onClick={() => setLightbox(i)}
                                            className="group relative block aspect-[3/4] w-full overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                            aria-label={`View ${img.label} photo ${i + 1}`}
                                        >
                                            <ProductImage
                                                src={img.src}
                                                alt={`${product.title} - ${img.label} ${i + 1}`}
                                            />
                                        </button>
                                    </Reveal>
                                ))}
                            </ul>
                        </>
                    )}

                    <div className="mt-14 text-center">
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1B4A72] transition-colors hover:text-[#00707F]"
                        >
                            <ArrowLeft size={16} aria-hidden/> All products
                        </Link>
                    </div>
                </div>
            </section>

            {/* Rendered into <body>: the page wrapper's entrance animation uses a
                transform, which would otherwise pin this "fixed" overlay to the page
                instead of the screen (the photo ended up off-screen when scrolled). */}
            {lightbox !== null && images[lightbox] && createPortal(
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                    role="dialog"
                    aria-modal="true"
                    onClick={close}
                >
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                    >
                        <X size={22}/>
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            prev();
                        }}
                        aria-label="Previous"
                        className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6"
                    >
                        <ChevronLeft size={26}/>
                    </button>
                    <LightboxImage
                        key={images[lightbox].src}
                        src={images[lightbox].src}
                        alt={`${product.title} - ${images[lightbox].label}`}
                    />
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            next();
                        }}
                        aria-label="Next"
                        className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6"
                    >
                        <ChevronRight size={26}/>
                    </button>
                    <p className="absolute bottom-4 text-sm text-white/70">
                        {lightbox + 1} / {images.length}
                    </p>
                </div>,
                document.body,
            )}
        </>
    );
}