# Menu Showcase Interactive

A static-first React + Vite + Tailwind CSS + GSAP portfolio of interactive restaurant menu concepts.

## 1. Local Setup
1. Open a terminal inside this project folder.
2. Install dependencies:
   ```bash
   npm install
3. Start the local dev server:
    ``` bash
    npm run dev
4. Server starts in localhost

## 2. Customizing Menu  (src/data/leather-book.json)

### Branding & Colors: 

Edit the config object at the top of src/data/leather-book.json to change restaurantName, tagline, logoUrl (either a local path in public/assets/... or an external HTTPS image URL), and bookTheme hex colors.

### Dish Interactivity Modes: Set "interactiveMode" on any dish:

	• "layered" — Opens an exploded vertical ingredient stack (requires "layers" array).

	• "orbit" — Opens a botanical/ingredient orbit view (requires "botanicals" array).

	• "plate" — Opens a hero culinary photo with numbered callout pins (requires "image" and "callouts").

	• "none" — Renders as clean menu typography. If "image" is provided, a subtle View Dish button automatically appears next to the price.
