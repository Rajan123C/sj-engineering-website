# SJ Engineering — Corporate & Product Catalogue Website

Lightweight, static website (zero build step required) ready for direct **GitHub + Vercel** deployment.

## Deploy to Vercel
1. Push the contents of this `website/` folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Leave the **Framework Preset** as **Other** and leave Build Command empty (Output Directory: `.`, or `website` if pushing the parent folder).
4. Click **Deploy**. `vercel.json` is already included for clean URLs, caching, and security headers.

## Activate Live Inquiry Form Submissions (Optional — Free)
Both the Contact form and Quick Quote modal already include client-side validation plus a direct `mailto:` fallback to `sjengineering23526@gmail.com`.

To receive submissions directly in your inbox without opening an email client, open `js/app.js` and configure **either**:
- **Formspree**: Create a free form at `https://formspree.io`, then replace `YOUR_FORM_ID` in `FORM_ENDPOINT`.
- **Web3Forms**: Create a free access key at `https://web3forms.com`, then paste it into `WEB3FORMS_ACCESS_KEY`.

## Swapping Images
All asset paths use relative URLs (`./assets/...`). See `assets/README.md` for exact filenames.
