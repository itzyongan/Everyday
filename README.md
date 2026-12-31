# Everyday

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)

Everyday builds lightweight web products for the small tasks that come up throughout the day. We design each one so you can open it, get an answer and get on with your day.

[**Visit Everyday ↗**](https://everydayx.pages.dev/)

## 📦 Our Products

| Product | Category |
| --- | --- |
| [Password Strength Checker](https://everydayx.pages.dev/#password) | Digital security |
| [Fuel Calculator](https://everydayx.pages.dev/#fuel) | Transportation |
| [Sugar Calculator](https://everydayx.pages.dev/#sugar) | Food and nutrition |

## ✨ Features

- 🌐 One website for all Everyday products, with no account or installation required.
- 📱 A consistent layout across phones, tablets and desktops.
- 🌗 Dark mode by default, with a light theme available.
- 🔒 Local processing that keeps your inputs in your browser.

## 🚀 Getting Started

### Prerequisites

All you need is a modern browser. Use the [live site](https://everydayx.pages.dev/) or run a local copy.

### Installation

1. Clone the repository and open the project folder.

   ```bash
   git clone https://github.com/itzyongan/Everyday.git
   cd Everyday
   ```

2. Open `index.html` in your browser. The repository includes the fonts and password estimator, so you can skip package installation and build steps.

For a local server, run `npm run dev` from the repository root and open [Everyday locally](http://127.0.0.1:5173/). This uses npm and Python 3 (`python`). Press Ctrl+C to stop the server.

## 📖 How to Use

Visit [Everyday](https://everydayx.pages.dev/) and select a product on the homepage or in the navigation bar. Switch products without leaving the page. For guidance on a specific product, select **How it works** below it.

## 🌗 Light and Dark Mode

Everyday starts in dark mode. Use the sun or moon button to switch themes. Your choice is saved in this browser when local storage is available.

The SVG favicon follows the device theme. Safari gets an explicit light or dark Apple touch icon. Android launchers share the white-on-black PNGs, with extra padding for adaptive masks.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 and CSS | Page structure, responsive layout and themes |
| Vanilla JavaScript | Tool switching, calculations and feedback |
| Lucide | Locally bundled interface icons |
| zxcvbn | Password strength and crack-time estimates |
| Web Crypto API | Random password generation |
| Cloudflare Pages | Static hosting |

## 📁 Project Structure

```text
Everyday/
├── index.html                 # Homepage and calculator views
├── tools/index.html           # Searchable directory
├── assets/
│   ├── css/                   # Shared base, layout and motion plus page styles
│   ├── js/
│   │   ├── shared/            # Navigation, theme and UI helpers
│   │   ├── pages/             # Homepage routing and directory filtering
│   │   └── tools/             # Password, sugar and fuel logic
│   ├── fonts/                 # DM Sans and license
│   ├── icons/                 # Site artwork, launcher icons and manifest
│   ├── vendor/                # Lucide subset, zxcvbn and licenses
│   └── preview.png            # Social preview
├── scripts/                   # Icon generation and locked dependencies
├── .github/                   # Funding and launcher icon workflow
├── package.json               # Local development server
└── sitemap.xml
```

### Interface icons

Both pages load a local subset of [Lucide](https://lucide.dev/) with its [license](assets/vendor/lucide/LICENSE). To add an icon, use an element such as `<i data-lucide="search"></i>`. Add names used only in JavaScript to the set in [ui-icons.mjs](scripts/ui-icons.mjs). Give icon-only buttons an accessible label.

Run the following commands from the project root and commit the generated files in `assets/vendor/lucide/` with the page changes. Visitors do not need npm or a CDN.

```sh
npm ci --prefix scripts --ignore-scripts
npm run ui-icons --prefix scripts
```

### Launcher icons

Edit the monochrome path in [favicon.svg](assets/icons/favicon.svg). Keep the square viewBox and let the path inherit its fill. [GitHub Actions](.github/workflows/icons.yml) regenerates and commits the tab and launcher icons when the source changes on main.

To preview an icon change locally, run these commands from the repository root with Node.js 22 or later.

```sh
npm ci --prefix scripts --ignore-scripts
npm run generate --prefix scripts
```

## 🌐 Deployment

Everyday runs on [Cloudflare Pages](https://everydayx.pages.dev/). To deploy a copy, publish the repository root as a static site with no build command. Keep `index.html` at the top level.

If you use another domain, update the canonical URL and social preview links in `index.html` and the directory canonical URL in `tools/index.html` and both URLs in `sitemap.xml`. The Google verification file belongs to the original site.

## 🔒 Privacy

We build our products to work directly in your browser. Everyday saves your theme preference locally and does not send your entries to a server. If you copy a result, your device may keep it in clipboard history.

## 🤝 Contributing

Have an idea for a new Everyday product or an improvement to an existing one? [Open an issue](https://github.com/itzyongan/Everyday/issues) and tell us what task you want to make easier.

1. Fork the repository and create a feature branch.
2. Make your changes and test them on desktop and mobile.
3. Check both light and dark themes.
4. Open a pull request describing your changes.

## 👤 Author

Developed by [itzyongan](https://github.com/itzyongan).

---

If Everyday makes your day a little easier, consider giving the project a ⭐ on GitHub!
