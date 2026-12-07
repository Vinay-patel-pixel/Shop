# Maa Ambe Furniture — Simple Website

A modern, responsive, static website for Maa Ambe Furniture with three pages:
- Home
- About us
- Product catalogue with search, category filters and sorting
- Product enquiry links that open WhatsApp with a prefilled message
- INR prices and stock availability labels

This version intentionally has **no login, database or admin dashboard**. It is a lightweight site you can publish quickly using GitHub Pages.

## 1. Personalise the site

Open `app.js` and change:

```js
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
```

Replace the placeholder with the owner's WhatsApp number, including country code and digits only. For India, a number will look like `919876543210`.

Edit the `products` array in the same file to change names, prices, categories, image URLs, descriptions, badges and availability. Product prices and details shown are sample content; replace them with your actual inventory before publishing.

## 2. Preview locally

No build tools are required. Open `index.html` in a browser, or use a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Upload to GitHub

1. Create a repository at https://github.com/new, for example `maa-ambe-furniture`.
2. Extract this project ZIP.
3. In a terminal opened in this folder, run:

```bash
git init
git add .
git status
git commit -m "Create Maa Ambe Furniture website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/maa-ambe-furniture.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If GitHub says `origin` already exists, use `git remote set-url origin https://github.com/YOUR-USERNAME/maa-ambe-furniture.git`.

## 4. Publish using GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then click **Save**.
5. Wait for the Pages deployment to finish. GitHub will show the published URL in Settings → Pages.

This project uses relative links, so it can run from a GitHub Pages project URL.

## Important notes

- Product cards use externally hosted Unsplash image URLs. Replace these with your own product photos when possible.
- WhatsApp enquiries cannot be directed to the shop until you set the real number.
- This static version does not save enquiries, manage products through a dashboard, or have customer accounts. To add those later, connect a backend and database.
