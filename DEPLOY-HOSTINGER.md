# Deploying the site to Hostinger

The site is a static build: `npm run build` puts everything in `dist/`, including
`.htaccess` (clean page addresses, 404 page, caching), `sitemap.xml` and `robots.txt`.
Only the **contents** of `dist/` go on the server, inside `public_html`.

## Make the upload zip

```powershell
npm run build
```

```powershell
C:\Windows\System32\tar.exe -a -c -f dextsourcing-site.zip -C dist .
```

Use this `tar` command, not "Send to > Compressed folder" or `Compress-Archive`:
those can save folder paths with backslashes, which break the folders on Hostinger.

## First upload

1. **hPanel > Websites**: make sure `dextsourcingbd.com` is added to your hosting plan.
2. **File Manager > `public_html`**: delete `default.php` (Hostinger's placeholder page).
   Leave `DO_NOT_UPLOAD_HERE` and the folder above `public_html` alone.
3. Upload `dextsourcing-site.zip` into `public_html`, right-click it > **Extract**, and
   extract into `public_html` itself (not a new subfolder). Delete the zip afterwards.
4. Check that `public_html` now holds `index.html`, `.htaccess`, `assets/`, `products/`,
   `services/` and the other `.html` files. `.htaccess` starts with a dot; if you can't
   see it, turn on "Show hidden files" in File Manager's settings.

## Point the domain at Hostinger

Before changing anything, write down every DNS record you have in Netlify
(Netlify > Domains > dextsourcingbd.com > DNS records), **especially MX and TXT records**:
they make `info@dextsourcingbd.com` work. Losing them stops email.

1. **hPanel > Domains > dextsourcingbd.com > DNS / Nameservers**: switch the nameservers
   to Hostinger's (`ns1.dns-parking.com`, `ns2.dns-parking.com`). If the domain is
   registered somewhere else, change the nameservers at that registrar instead.
2. In Hostinger's **DNS zone editor**, re-create the MX/TXT (email) records you wrote down,
   unless your email is already hosted by Hostinger.
3. Wait for DNS to update (usually under an hour, up to 24-48 hours).
4. **hPanel > Security > SSL**: install the free SSL certificate and turn on **Force HTTPS**.

## Check it works

- `https://dextsourcingbd.com` loads, with no "Powered by Netlify".
- Opening `https://dextsourcingbd.com/about` directly (or refreshing it) works.
- `https://www.dextsourcingbd.com` redirects to `https://dextsourcingbd.com`.
- A made-up address such as `/abc` shows the site's "page not found".

Then, in Netlify, remove the domain and delete the site (or stop auto-deploys), and
submit `https://dextsourcingbd.com/sitemap.xml` in Google Search Console.

## Updating the site later

Build and zip again (commands above), then in `public_html` delete the old `assets`
folder, upload the new zip and extract it, overwriting existing files.
