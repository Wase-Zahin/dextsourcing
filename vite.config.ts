import {defineConfig, type Plugin} from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import {absoluteUrl, getPageMeta, NOT_FOUND, ORGANIZATION, PAGES, type PageMeta, SITE_NAME, SITE_URL} from './src/seo/pages.ts'
import {renderHead} from './src/seo/head.ts'

const HEAD_START = '<!--seo:start-->'
const HEAD_END = '<!--seo:end-->'
const BODY_START = '<!--seo-body:start-->'
const BODY_END = '<!--seo-body:end-->'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Site-wide structured data: who we are and how to reach us. */
function organizationJsonLd(): string {
    const o = ORGANIZATION
    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': `${SITE_URL}/#organization`,
                name: o.name,
                url: `${SITE_URL}/`,
                logo: absoluteUrl(o.logo),
                email: o.email,
                telephone: o.phone,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: o.street,
                    addressLocality: o.city,
                    postalCode: o.postalCode,
                    addressCountry: o.country,
                },
                contactPoint: [{
                    '@type': 'ContactPoint',
                    contactType: 'sales',
                    email: o.email,
                    telephone: o.phone,
                    availableLanguage: ['English', 'Bengali'],
                }],
                sameAs: o.sameAs,
            },
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: `${SITE_URL}/`,
                publisher: {'@id': `${SITE_URL}/#organization`},
                inLanguage: 'en',
            },
        ],
    }
    return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

/**
 * Plain HTML for visitors and crawlers that do not run JavaScript: the page's
 * heading, summary and links to every page. Browsers with JavaScript never show it.
 */
function noscriptBody(meta: PageMeta): string {
    const links = PAGES.map((p) => `<li><a href="${p.path}">${esc(p.title.split(' | ')[0])}</a></li>`).join('')
    return `<noscript><h1>${esc(meta.title)}</h1><p>${esc(meta.description)}</p><nav><ul>${links}</ul></nav></noscript>`
}

function pageHtml(template: string, meta: PageMeta, notFound = false): string {
    const head = `${HEAD_START}\n    ${renderHead(meta, notFound)}\n    ${HEAD_END}`
    const body = `${BODY_START}${noscriptBody(meta)}${BODY_END}`
    return template
        .replace(new RegExp(`${HEAD_START}[\\s\\S]*?${HEAD_END}`), () => head)
        .replace(new RegExp(`${BODY_START}[\\s\\S]*?${BODY_END}`), () => body)
}

/**
 * SEO for this single-page app:
 * - fills the page <head> (title, description, canonical, Open Graph, structured data)
 * - writes a real HTML file per page so crawlers and link previews get the right tags
 * - writes sitemap.xml, robots.txt, 404.html, .htaccess (Hostinger) and _redirects (Netlify)
 */
const SITE_HOST = new URL(SITE_URL).host
function seo(): Plugin {
    return {
        name: 'dext-seo',
        transformIndexHtml(html, ctx) {
            const path = ctx.originalUrl?.split(/[?#]/)[0] ?? '/'
            const meta = getPageMeta(path)
            return html
                .replace('<!--seo-head-->', () => `${organizationJsonLd()}\n    ${HEAD_START}${HEAD_END}`)
                .replace('<!--seo-body-->', () => `${BODY_START}${BODY_END}`)
                .replace(new RegExp(`${HEAD_START}${HEAD_END}`), () => `${HEAD_START}\n    ${renderHead(meta, meta === NOT_FOUND)}\n    ${HEAD_END}`)
                .replace(`${BODY_START}${BODY_END}`, () => `${BODY_START}${noscriptBody(meta)}${BODY_END}`)
        },
        // 'post': runs after Vite has added index.html to the output.
        generateBundle: {order: 'post', handler(_, bundle) {
            const index = bundle['index.html']
            if (!index || index.type !== 'asset') return
            const template = String(index.source)
            const emit = (fileName: string, source: string) => this.emitFile({type: 'asset', fileName, source})

            // One HTML file per page, e.g. /about -> about.html (the home page keeps index.html).
            index.source = pageHtml(template, getPageMeta('/'))
            for (const page of PAGES) {
                if (page.path === '/') continue
                emit(`${page.path.slice(1)}.html`, pageHtml(template, page))
            }
            // /services only redirects to the home page's services section.
            emit('services.html', pageHtml(template, {...getPageMeta('/'), path: '/'}))
            emit('404.html', pageHtml(template, NOT_FOUND, true))

            const today = new Date().toISOString().slice(0, 10)
            emit('sitemap.xml', [
                '<?xml version="1.0" encoding="UTF-8"?>',
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
                ...PAGES.map((p) => `  <url><loc>${absoluteUrl(p.path)}</loc><lastmod>${today}</lastmod><priority>${(p.priority ?? 0.5).toFixed(1)}</priority></url>`),
                '</urlset>',
                '',
            ].join('\n'))

            emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

            // Hostinger (LiteSpeed/Apache): clean URLs, one address per page, real 404s.
            emit('.htaccess', [
                '# Generated by the build (vite.config.ts). Do not edit on the server.',
                'Options -Indexes',
                'DirectoryIndex index.html',
                'ErrorDocument 404 /404.html',
                '',
                'RewriteEngine On',
                '',
                `# One address per page: www.${SITE_HOST} -> ${SITE_HOST}`,
                `RewriteCond %{HTTP_HOST} ^www\\.${SITE_HOST.replace(/\./g, '\\.')}$ [NC]`,
                `RewriteRule ^ https://${SITE_HOST}%{REQUEST_URI} [R=301,L]`,
                '',
                '# /about/ -> /about',
                'RewriteRule ^(.+)/$ /$1 [R=301,L]',
                '',
                '# /about -> about.html (the address bar keeps /about)',
                'RewriteCond %{DOCUMENT_ROOT}/$1.html -f',
                'RewriteRule ^(.+)$ /$1.html [L]',
                '',
                '# Pages are always checked for updates; hashed files in /assets are cached (see assets/.htaccess)',
                '<IfModule mod_headers.c>',
                '  <FilesMatch "\\.html$">',
                '    Header set Cache-Control "no-cache"',
                '  </FilesMatch>',
                '</IfModule>',
                '',
            ].join('\n'))
            emit('assets/.htaccess', [
                '# Files here have a content hash in their name, so they can be cached for a year.',
                '<IfModule mod_headers.c>',
                '  Header set Cache-Control "public, max-age=31536000, immutable"',
                '</IfModule>',
                '',
            ].join('\n'))

            // Netlify (kept while the site still deploys there): same clean URLs.
            emit('_redirects', [
                ...PAGES.filter((p) => p.path !== '/').map((p) => `${p.path}  ${p.path}.html  200!`),
                '/services  /services.html  200!',
                '/*  /404.html  404',
                '',
            ].join('\n'))
        }},
    }
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        seo(),
    ],
})
