# Abi’s Foods — Taste Like Home

Website for the Abi’s Foods cloud kitchen: daily meals, subscriptions, corporate food and functions.
Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Files
| File | What it is |
|---|---|
| `index.html` | Page structure and text |
| `style.css` | All design: colours, layout, animation, phone/tablet/desktop sizes |
| `script.js` | Intro, 3D photo wall, flip cards, gallery, WhatsApp/call buttons, Admin panel |
| `assets/` | All photos, the logo emblem and the background (`bg.jpg`) |
| `package.json` | Optional: lets you run `npm start` for a local preview |

## Run locally
Double-click `index.html`, or run `npm start` (needs Node.js) and open the address it shows.

## Change things
- **Phone / WhatsApp / email:** in `script.js`, edit `DEFC` (search for `DEFC`). The number is 10 digits for the phone and `91` + number for WhatsApp.
- **Menu items and photos:** in `script.js`, edit the `D0` list (name, description, category, photo key). Put new photos in `assets/` and add the file to the `IMG` list at the top of `script.js`.
- **Quick edits without code:** open the site, click **Admin** in the footer (default passcode `abis2026`), add photos, rename or remove items, change contact details. Admin edits save only in that browser. Use Export/Import to move them.
- **Colours:** top of `style.css` (`:root`).
- No prices are shown anywhere by design; customers call or WhatsApp.

## Put it online with your .com (free)
1. Create a free account on Netlify (or Vercel / Cloudflare Pages).
2. Drag this whole folder into the deploy box.
3. In the site settings add your custom domain, then add the DNS records it shows at the company where you bought the domain.
4. HTTPS is added automatically.

Contact: 7010933369 · abisfoods99@gmail.com
