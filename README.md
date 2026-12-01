# Napoli Pizzeria

**A modern, responsive website for a local pizzeria, built with plain HTML, CSS and JavaScript.**

**Live:** [jocke-1994.github.io/napoli-pizzeria](https://jocke-1994.github.io/napoli-pizzeria/)

The site is a demo I use to show small businesses what a website of their own could look like. The text on the site is in Swedish.

## Features

- **Full menu** split into pizzas, kebab, kids' menu, salads and vegetarian dishes, each with its own section.
- **Image gallery** with a lightbox that you can step through with the arrow keys and close with Escape.
- **Sticky navigation** that changes style when you scroll and highlights the section you are in.
- **Mobile menu** that opens with a toggle and closes when you pick a link or click outside it.
- **Fade-in animations** on scroll, using `IntersectionObserver`.
- **Responsive layout** for phones, tablets and wide screens.

## Tech

| Part | Technology |
|:---|:---|
| **Markup** | Semantic HTML5 |
| **Styling** | Plain CSS with custom properties and media queries. No framework. |
| **Behaviour** | Vanilla JavaScript. No dependencies. |
| **Hosting** | GitHub Pages |

## Run locally

There is no build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Structure

```
napoli-pizzeria/
├── index.html    page content and menu
├── styles.css    layout, theme and responsive rules
└── script.js     navigation, lightbox and scroll animations
```
