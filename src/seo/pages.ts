/**
 * SEO data for every page: used by the site at runtime (usePageMeta) and by the
 * build (vite.config.ts) to write a real HTML file per page with the right
 * <title>, description and social tags, plus sitemap.xml and robots.txt.
 *
 * Plain data only (no image or React imports): the build reads it in Node.
 */

/** The live address of the site. Change it here if the domain is different. */
export const SITE_URL = "https://dextsourcingbd.com";

export const SITE_NAME = "Dext Sourcing";

/** Social share image (1200x630) in /public. */
export const DEFAULT_IMAGE = "/og-image.jpg";

export const ORGANIZATION = {
    name: "Dext Sourcing",
    email: "info@dextsourcingbd.com",
    phone: "+880 1355 330355",
    street: "House# 340, Road# 15, Block# K, Banasree",
    city: "Dhaka",
    postalCode: "1219",
    country: "BD",
    logo: "/dextsourcing.jpeg",
    sameAs: [
        "https://www.linkedin.com/company/dextsourcing/",
        "https://www.facebook.com/share/Dextsourcing",
        "https://www.instagram.com/dextsourcing",
    ],
};

export type PageMeta = {
    path: string;
    /** Shown in the browser tab and search results (keep under ~60 characters). */
    title: string;
    /** Search result snippet (about 120-160 characters). */
    description: string;
    /** Breadcrumb trail for structured data, without "Home". */
    crumbs?: { name: string; path: string }[];
    /** Sitemap priority, 0.0-1.0. */
    priority?: number;
};

const product = (slug: string, name: string, description: string): PageMeta => ({
    path: `/products/${slug}`,
    title: `${name} Garment Manufacturer in Bangladesh | ${SITE_NAME}`,
    description,
    crumbs: [{name: "Products", path: "/products"}, {name, path: `/products/${slug}`}],
    priority: 0.8,
});

const service = (slug: string, name: string, description: string): PageMeta => ({
    path: `/services/${slug}`,
    title: `${name} | ${SITE_NAME} Bangladesh`,
    description,
    crumbs: [{name: "Services", path: "/#services"}, {name, path: `/services/${slug}`}],
    priority: 0.7,
});

export const PAGES: PageMeta[] = [
    {
        path: "/",
        title: "Dext Sourcing | Apparel Manufacturer & Exporter in Bangladesh",
        description:
            "Dext Sourcing is a Bangladesh apparel buying house, manufacturer and exporter of woven, denim, knit, sweater and home textile products from compliant factories.",
        priority: 1.0,
    },
    {
        path: "/about",
        title: `About Us | ${SITE_NAME} Bangladesh`,
        description:
            "Meet Dext Sourcing, a multinational apparel buying hub in Dhaka, Bangladesh, managing sourcing, sampling, production and shipment for global fashion brands.",
        crumbs: [{name: "About", path: "/about"}],
        priority: 0.8,
    },
    {
        path: "/products",
        title: `Our Products: Woven, Denim, Knit & Sweater | ${SITE_NAME}`,
        description:
            "Explore the garments we manufacture in Bangladesh: woven shirts and trousers, denim, knitwear, sweaters, home textiles, towels, loungewear and more.",
        crumbs: [{name: "Products", path: "/products"}],
        priority: 0.9,
    },
    product("woven", "Woven",
        "Woven shirts, trousers, shorts, jackets and workwear made in Bangladesh. Lead time 80-90 days from compliant factories, with full sampling support."),
    product("knit", "Knit",
        "Knit T-shirts, polo shirts, hoodies, sweatshirts, kids wear and activewear made in Bangladesh. Lead time 60-70 days, repeat orders in 30-40 days."),
    product("denim", "Denim",
        "Denim jeans, jackets, shorts, skirts and custom-washed denim manufactured in Bangladesh with precise fits and specialized washing. Lead time 80-90 days."),
    product("sweater", "Sweater",
        "Sweaters, cardigans, polos, vests and fine-gauge knits from Bangladesh sweater factories, in a wide range of gauges, yarns and stitch patterns."),
    {
        ...product("hometextile-other", "Home Textile & Towel",
            "Terry towels, Turkish hammam, beach and kitchen towels, bathrobes, bed spreads, loungewear, jute and leather goods from Bangladesh partner factories."),
        title: `Home Textile & Towel Manufacturer in Bangladesh | ${SITE_NAME}`,
        crumbs: [{name: "Products", path: "/products"}, {name: "Home Textile & Others", path: "/products/hometextile-other"}],
    },
    service("r-d", "Research & Development",
        "Trend, fabric, wash and trim research so your apparel styles are cost-effective, durable and ready before the season starts."),
    service("sample-development", "Sample Development",
        "Proto, fit, size-set, pre-production and salesman samples made to your tech pack, with extra priority to get them right the first time."),
    service("merchandising", "Merchandising",
        "One dedicated merchandiser from costing and quotation to shipment: order planning, fabric and trims booking, approvals and honest status updates."),
    service("fabric-sourcing", "Fabric Sourcing",
        "Woven, denim, knit and jersey fabrics sourced from trusted mills, color-matched and tested for shrinkage, color fastness and GSM before cutting."),
    service("production", "Garment Production",
        "Garment production across 14+ compliant factories in Bangladesh with separate knit, woven, denim and sweater lines, tracked closely every day."),
    service("qa-and-qc", "QA and QC",
        "Experienced inspectors check fabric, inline and final garment quality to your AQL standard at every stage of production."),
    service("delivery-and-shipment", "Delivery and Shipment",
        "Proper export packing and on-time delivery of finished garments to your forwarder or port, with shipment updates until handover."),
    service("knitting", "Knitting",
        "In-house knitting for single jersey, rib, interlock, pique, fleece, yarn-dyed stripes, jacquard and flat-knit sweater panels."),
    service("embroidery", "Embroidery",
        "Flat and 3D puff embroidery, appliqué, patches and all-over designs, digitized and sample-approved before bulk production."),
    service("dying-washing", "Garment Dyeing & Washing",
        "Garment and pigment dyeing, enzyme, stone and acid washes, denim distressing, all tested for color fastness and shrinkage."),
    service("printing", "Garment Printing",
        "Screen, rubber, digital, pigment, discharge, foil and special-effect printing matched to your approved artwork and strike-off."),
    service("trimming-accessories", "Trims & Accessories",
        "Labels, hang tags, buttons, zippers, threads, elastics, polybags and cartons sourced and approved together with your garments."),
    {
        path: "/compliance-ethics",
        title: `Compliance & Ethics | ${SITE_NAME}`,
        description:
            "Our factories follow local law and global compliance standards for worker safety, health, fair wages and the environment, backed by recognised certifications.",
        crumbs: [{name: "Compliance & Ethics", path: "/compliance-ethics"}],
        priority: 0.7,
    },
    {
        path: "/contact",
        title: `Contact Us | ${SITE_NAME} Bangladesh`,
        description:
            "Contact Dext Sourcing in Banasree, Dhaka for apparel quotations and sampling. Email info@dextsourcingbd.com or call +880 1355 330355.",
        crumbs: [{name: "Contact", path: "/contact"}],
        priority: 0.8,
    },
    {
        path: "/faq",
        title: `FAQ: Orders, MOQ, Lead Time & Payment | ${SITE_NAME}`,
        description:
            "Answers to common questions about ordering garments from Dext Sourcing: minimum order quantity, pricing, sampling, lead times, payment and shipment.",
        crumbs: [{name: "FAQ", path: "/faq"}],
        priority: 0.6,
    },
    {
        path: "/privacy-policy",
        title: `Privacy Policy | ${SITE_NAME}`,
        description: "How Dext Sourcing collects, uses and protects the information you share with us through this website.",
        crumbs: [{name: "Privacy Policy", path: "/privacy-policy"}],
        priority: 0.3,
    },
];

export const NOT_FOUND: PageMeta = {
    path: "/404",
    title: `Page not found | ${SITE_NAME}`,
    description: "The page you are looking for does not exist.",
};

/** Meta for a path; falls back to the 404 meta. */
export function getPageMeta(path: string): PageMeta {
    const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
    return PAGES.find((p) => p.path === clean) ?? NOT_FOUND;
}

export const absoluteUrl = (path: string) => SITE_URL + (path === "/" ? "/" : path);
