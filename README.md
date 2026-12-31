# Everyday

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)

Everyday builds lightweight web tools for the small tasks that come up throughout the day. We design each one so you can open it, get an answer and get on with your day.

[**Visit Everyday ↗**](https://everydayx.pages.dev/)

## 📦 Our Tools

| Tool | Category |
| --- | --- |
| [Password Strength Checker](https://everydayx.pages.dev/password-strength-checker/) | Digital security |
| [Fuel Calculator](https://everydayx.pages.dev/fuel-calculator/) | Transportation |
| [Sugar Calculator](https://everydayx.pages.dev/sugar-calculator/) | Food and nutrition |

## ✨ Features

- 🌐 One website for all Everyday tools, with no account or installation required.
- 📱 A consistent layout across phones, tablets and desktops.
- 🌗 Dark mode by default, with a light theme available.
- 🔒 Local processing that keeps your inputs in your browser.

## 🚀 Getting Started

Use the [live site](https://everydayx.pages.dev/) in a modern browser. For local development, install Node.js 22 or later with npm and Python 3 available as `python`.

```sh
git clone https://github.com/itzyongan/Everyday.git
cd Everyday
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Builds the site, watches for edits and serves [the development site](http://127.0.0.1:5173/) |
| `npm run build` | Recreates `dist/` from `public/` and `src/` using Node.js alone |
| `npm run preview` | Serves [the last build](http://127.0.0.1:4173/) without watching for changes |

Edit files in `src/` or `public/`, then refresh your browser after the build finishes. Press Ctrl+C to stop the server. Both servers bind to this computer only. Only the icon generators require installing dependencies.

## 📖 How to Use

Visit [Everyday](https://everydayx.pages.dev/) and select a tool on the homepage or in the navigation bar. Each tool has its own page that you can bookmark or share. For guidance on a specific tool, select **How it works** below it.

## 🌗 Light and Dark Mode

Everyday starts in dark mode. Use the sun or moon button to switch themes. Your choice is saved in this browser when local storage is available.

The SVG favicon follows the device theme. Safari gets an explicit light or dark Apple touch icon. Android launchers share the white-on-black PNGs, with extra padding for adaptive masks.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 and CSS | Page structure, responsive layout and themes |
| Vanilla JavaScript | Navigation, calculations and feedback |
| Lucide | Locally bundled interface icons |
| zxcvbn | Password strength and crack-time estimates |
| Web Crypto API | Random password generation |
| Cloudflare Pages | Static hosting |

## 📁 Project Structure

```text
Everyday/
├── src/
│   ├── index.html           # Homepage
│   ├── tools/index.html     # Searchable directory
│   ├── password-strength-checker/index.html
│   ├── sugar-calculator/index.html
│   ├── fuel-calculator/index.html
│   ├── partials/header.html # Shared navigation inserted during the build
│   └── assets/
│       ├── css/             # Shared, page and tool styles
│       └── js/              # Shared, page and tool scripts
├── public/
│   ├── assets/              # Fonts, icons, images, preview and vendor libraries
│   ├── _redirects           # Cloudflare Pages rules
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/                 # Build, development server and icon generators
├── dist/                    # Generated site, ignored by Git
├── .github/                 # Funding and icon workflow
└── package.json
```

### Interface icons

All pages load a local subset of [Lucide](https://lucide.dev/) with its [license](public/assets/vendor/lucide/LICENSE). To add an icon, use an element such as `<i data-lucide="search"></i>`. Add names used only in JavaScript to the set in [ui-icons.mjs](scripts/ui-icons.mjs). Give icon-only buttons an accessible label.

Run the following commands from the project root and commit the generated files in `public/assets/vendor/lucide/` with the page changes. Visitors do not need npm or a CDN.

```sh
npm ci --prefix scripts --ignore-scripts
npm run ui-icons --prefix scripts
```

### Launcher icons

Edit the monochrome path in [favicon.svg](public/assets/icons/favicon.svg). Keep the square viewBox and let the path inherit its fill. [GitHub Actions](.github/workflows/icons.yml) regenerates and commits the tab and launcher icons when the source changes on main.

To preview an icon change locally, run these commands from the repository root with Node.js 22 or later.

```sh
npm ci --prefix scripts --ignore-scripts
npm run generate --prefix scripts
```

## 🌐 Deployment

Run `npm run build` followed by `npm run preview` to check the homepage and [tools directory](http://127.0.0.1:4173/tools/) locally. The Python server does not apply Cloudflare's `_redirects` rules.

Configure [Cloudflare Pages](https://everydayx.pages.dev/) before deploying this layout.

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Build command | `npm run build` |
| Build output directory | `dist` |

Keep generated output out of Git. Each build replaces `dist/`. Files in `public/` and `src/` share the same output tree, so give them distinct paths.

For a different domain, update the canonical and social links in all five HTML pages, `public/sitemap.xml` and the sitemap address in `public/robots.txt`. Replace or remove the original site's Google verification file in `public/`.

## 🔒 Privacy

We build our tools to work directly in your browser. Everyday saves your theme preference locally and does not send your entries to a server. The fuel calculator requests prices from `apigasoline.cambodroid.top` and exchange rates from `open.er-api.com` without including your calculator inputs. If you copy a result, your device may keep it in clipboard history.

## 🤝 Contributing

Have an idea for a new Everyday tool or an improvement to an existing one? [Open an issue](https://github.com/itzyongan/Everyday/issues) and tell us what task you want to make easier.

1. Fork the repository and create a feature branch.
2. Make your changes and test them on desktop and mobile.
3. Check both light and dark themes.
4. Open a pull request describing your changes.

## 👤 Author

Developed by [itzyongan](https://github.com/itzyongan).

---

If Everyday makes your day a little easier, consider giving the project a ⭐ on GitHub!
