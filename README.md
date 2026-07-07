# FAQ Accordion

A polished solution to the [Frontend Mentor FAQ accordion challenge](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz). The component is built as a small, dependency-free static site with semantic HTML, responsive CSS, and a minimal JavaScript layer for accordion behavior and keyboard navigation.

![FAQ accordion preview](./screenshot.png)

## Links

- Repository: [github.com/meligavincent/faq-accordion-main](https://github.com/meligavincent/faq-accordion-main)
- Live site: [meligavincent.github.io/faq-accordion-main](https://meligavincent.github.io/faq-accordion-main/)
- Challenge: [Frontend Mentor - FAQ accordion](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz)

## Overview

Users can open and close FAQ answers, move between questions with keyboard controls, and view a layout tuned for mobile and desktop breakpoints. The implementation keeps the markup accessible by leaning on native `<details>` and `<summary>` elements, then adds a small enhancement so only one answer remains open at a time.

## Features

- Responsive layout matching the mobile and desktop challenge compositions.
- Native disclosure controls for accessible open and closed states.
- Single-panel accordion behavior, so opening one answer closes the previous one.
- Keyboard support for `ArrowUp`, `ArrowDown`, `Home`, and `End` between FAQ triggers.
- Visible hover, active, and focus states for interactive questions.
- Local Work Sans font loading with `font-display: swap`.

## Built With

- Semantic HTML5
- CSS custom properties
- CSS Grid and Flexbox
- Mobile-first responsive CSS
- Native `<details>` / `<summary>` elements
- Vanilla JavaScript
- GitHub Pages static hosting

## Project Structure

```text
.
├── assets/
│   ├── fonts/
│   └── images/
├── design/
├── index.html
├── script.js
├── screenshot.png
├── style.css
└── style-guide.md
```

## Run Locally

No package installation is required.

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## Accessibility Notes

The accordion starts from native browser semantics instead of recreating disclosure controls from generic buttons and divs. JavaScript only enhances the experience by synchronizing `aria-expanded`, closing sibling panels, and adding expected keyboard shortcuts for moving between questions.

## QA Checklist

- Static assets serve correctly from a local HTTP server.
- Desktop viewport checked at `1440x900`.
- Mobile viewport checked at `375x812`.
- Accordion click interaction verified.
- Keyboard movement verified with `ArrowDown`.
- Console checked for runtime errors and warnings.
- Fresh `screenshot.png` captured from the final local page.

## What I Learned

This project is a good example of using platform features first. Native disclosure elements provide a strong baseline for accessibility, while a small script can add the specific accordion behavior requested by the challenge without taking over the whole interaction model.

The most important implementation detail is keeping visual state and assistive state in sync when one panel closes another:

```js
otherItem.open = false;
summaryByItem.get(otherItem)?.setAttribute("aria-expanded", "false");
```

## Continued Development

Future iterations could add a small transition for answer reveal while preserving native disclosure behavior and respecting `prefers-reduced-motion`.

## Author

- GitHub: [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor: [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
