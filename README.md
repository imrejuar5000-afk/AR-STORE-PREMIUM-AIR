# AR STORE PREMIUM — GitHub Pages deployment

This project is configured for the GitHub Pages repository site:
https://imrejuar5000-afk.github.io/AR-STORE-PREMIUM-AIR/

## Publish
1. Upload the contents of this folder (not the outer ZIP folder) to the repository `AR-STORE-PREMIUM-AIR`, branch `main`.
2. Keep the existing `favicon.png` file in the repository root. The site HTML now references it.
3. Open repository **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy AR STORE PREMIUM to GitHub Pages** to finish successfully.
5. Visit the URL above.

The original project README is retained below.

---

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/366f825f-1371-478a-a50c-0f6c4f96a6c5

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
