# Everyday

[Everyday](https://everydayx.pages.dev/) is a pair of browser tools hosted on Cloudflare Pages. Open index.html locally or serve the repository root as a static site. No build or package installation is required.

## [Password checker](https://everydayx.pages.dev/#password)

Type a sample to see its strength and estimated crack time, or generate a random 20-character password. The bundled zxcvbn library checks common patterns and estimates time at 10 billion guesses per second. Estimates are illustrative. Passwords stay in the browser unless you explicitly copy them to your clipboard.

## [Sugar calculator](https://everydayx.pages.dev/#sugar)

Select food or drink. Enter grams of sugar per 100 g or 100 ml and the serving size. The calculator multiplies these values and divides by 100. One teaspoon is approximately 4 g. Use added sugar for the [daily comparisons](https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sugar/how-much-sugar-is-too-much/).

## App settings

The first visit uses the system theme. The theme button saves your preference locally. The manifest provides shortcuts for supported devices. The original portfolio icons are bundled with those shortcuts. The old service worker cleanup scripts belong to the previous origin and are not needed here.

Third-party licenses for zxcvbn and the bundled fonts are included at the repository root.
