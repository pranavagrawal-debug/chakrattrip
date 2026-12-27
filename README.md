# Chakrata Escape — interactive trip site

A responsive static website for the 31 Dec 2026 – 3 Jan 2027 Chakrata trip. Includes a live departure countdown, day selector, route links, winter trail contingency switch, group budget calculator, persistent packing checklist, and share/copy actions.

## Deploy to Vercel
1. Upload the contents of this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Set Framework Preset to **Other**. Leave Build Command empty and Output Directory as `.`.
4. Deploy. No build step is required.

The site is static HTML/CSS/JS. The checklist uses browser local storage; it is saved on the device/browser where it is checked. The countdown uses the planned departure time in India Standard Time.

## Files
- `index.html` — page content and interactions' structure
- `styles.css` — responsive visual design
- `script.js` — countdown, day tabs, budget calculator, checklist and sharing
- `chakrata_trip_itinerary.pdf` — printable itinerary
