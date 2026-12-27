# Everyday

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)

[**Open Everyday ↗**](https://everydayx.pages.dev/)

Everyday brings two tools together in your browser. Check how predictable a password is, generate a new one, or turn the sugar content on a nutrition label into grams and teaspoons per serving.

## ✨ Features

- 🔐 Get a live character count, a five-level strength rating and an estimated crack time.
- 🎲 Generate a 20-character password, reveal it or copy it to your clipboard.
- 🥤 Calculate sugar for drinks in millilitres and food in grams.
- 🥄 See teaspoons per serving and compare added sugar with daily reference limits.
- 🌗 Switch between light and dark mode on desktop or mobile.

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

## 📖 How to Use

### Password checker

1. Enter a sample password or select **Generate password**.
2. Watch the strength meter and estimated crack time update as you type.
3. Use the eye icon to reveal or hide the password. The copy icon sends it to your device’s clipboard.

### Sugar calculator

1. Select **Sugar calculator**, then choose **Drink** or **Food**.
2. Enter the grams of sugar per 100 ml or 100 g from the label.
3. Enter the serving size in the matching unit. The results update immediately.

Select **Try an example** to fill both fields or **Reset** to clear them.

## 🧮 How It Works

### Password strength

[The zxcvbn library](https://github.com/dropbox/zxcvbn) looks for predictable patterns such as common words, repeated characters and sequences. Everyday maps its score to five ratings from **Very weak** to **Very strong**.

The displayed time uses a model of 10 billion guesses per second. Actual times depend on how a service stores and protects passwords. The generator uses the browser’s `crypto.getRandomValues()` API.

### Sugar per serving

| Result | Calculation |
| --- | --- |
| Sugar in grams | Sugar per 100 units × serving size ÷ 100 |
| Approximate teaspoons | Grams of sugar ÷ 4 |
| Percentage of daily limit | Grams of added sugar ÷ daily limit in grams × 100 |

**Example** — A 330 ml drink containing 10.6 g of sugar per 100 ml has 34.98 g of sugar. Everyday displays **35 g** and **8.7 teaspoons** because it rounds each result separately.

## 🎯 Daily Sugar Limits

Everyday uses the [American Heart Association’s daily added sugar guidelines](https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sugar/how-much-sugar-is-too-much/) for adults.

| Group | Daily added sugar limit |
| --- | ---: |
| Women | 25 g |
| Men | 36 g |

Use the **added sugar** value for this comparison. Total sugar can include naturally occurring sugars. The percentages cover one serving and do not track other food or drinks consumed that day.

## 🌗 Light and Dark Mode

Everyday starts with your device’s color scheme. Use the sun or moon button to change themes. Your browser saves the preference in `localStorage` when available.

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 and CSS | Page structure, responsive layout and themes |
| Vanilla JavaScript | Tool switching, calculations and feedback |
| zxcvbn | Password strength and crack-time estimates |
| Web Crypto API | Random password generation |
| Cloudflare Pages | Static hosting |

## 📁 Project Structure

```text
Everyday/
├── assets/
│   ├── css/style.css       # Layout, themes and responsive styles
│   ├── fonts/              # Local font files
│   ├── js/
│   │   ├── app.js          # Navigation, themes and help dialog
│   │   ├── password.js     # Strength checker and generator
│   │   ├── sugar.js        # Serving calculations and comparisons
│   │   └── ui.js           # Shared icons and notifications
│   ├── vendor/zxcvbn.js    # Bundled password estimator
│   └── preview.png         # Social link preview
├── licenses/               # Third-party licenses
├── favicon.svg
├── index.html
├── manifest.webmanifest
├── README.md
└── sitemap.xml
```

## 🌐 Deployment

Everyday runs on [Cloudflare Pages](https://everydayx.pages.dev/). To deploy a copy, publish the repository root as a static site with no build command. Keep `index.html` at the top level.

If you use another domain, update the canonical URL and social preview links in `index.html` and the homepage URL in `sitemap.xml`. The Google verification file belongs to the original site.

## 🔒 Privacy

Both tools process your inputs locally. Everyday does not send passwords or nutrition values to a server. The app saves only your theme preference. Switching to the sugar calculator clears the password field. Anything you copy may remain in your device’s clipboard history.

## 🤝 Contributing

[Report a bug or suggest a feature](https://github.com/itzyongan/Everyday/issues). To contribute code, fork the repository, create a branch and open a pull request. Test both tools in light and dark mode at desktop and mobile widths.

## ⚕️ Disclaimer

Password ratings are estimates, and sugar comparisons are general nutrition references. Use sample passwords when exploring the checker and consult a qualified professional for personal dietary advice.

## 👤 Author

Developed by [itzyongan](https://github.com/itzyongan).

---

If you find Everyday useful, consider giving it a ⭐ on GitHub!
