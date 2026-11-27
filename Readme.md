# Task 26: ReactJS Props - Reusable Card Component

A reusable React `Card` component that shows its content from **props**. The cards are rendered from an array of objects, and each card has a **gradient border**. Built with [Vite](https://vite.dev/) and React.

## What was built

- `Card` component (`src/components/Card.jsx`) receives `image`, `title` and `description` as props.
- `src/cardsData.js` holds an array of 12 objects (`id`, `title`, `description`, `image`).
- `App.jsx` loops over the array with `map()` and passes each object's values to `<Card />` as props, with a unique `key`.
- The cards sit in a 3-column CSS grid on a black background.

## Decisions made

1. **One reusable component, data outside it.** The card has no hard-coded text, so adding a card means adding one object to the array.
2. **Gradient border technique.** CSS `border` cannot take a gradient directly, so the outer `.card` has a `linear-gradient` background with `3px` padding, and the inner `.card-inner` has a solid black background on top. Only the 3px edge shows the gradient.
3. **CSS Grid** (`repeat(3, 1fr)`) for the layout, with media queries: 2 columns under 800px and 1 column under 480px.
4. **Small hover lift** on each card (transform + soft shadow) for feedback.
5. **Images** are imported through Vite from `src/assets/` and use `object-fit: cover` so they never stretch.

## Project structure

```
react-props-cards/
|-- index.html
|-- package.json
|-- vite.config.js
|-- Readme.md
`-- src/
    |-- main.jsx
    |-- App.jsx
    |-- App.css, index.css
    |-- cardsData.js
    |-- assets/            card1.png ... card12.png
    `-- components/Card.jsx
```

## How to run

You need [Node.js](https://nodejs.org/) (version 20 or newer).

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
```

Deploy the generated `dist` folder (Netlify, Vercel or GitHub Pages).

## Note

`node_modules` is removed before zipping. The card images are illustrations made for this project; replace the files in `src/assets/` to use your own pictures.
