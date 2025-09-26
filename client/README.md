THRCCCC React Frontend

This React app mirrors the existing static site exactly by fetching and rendering the original HTML pages, CSS, images, and JS from the Node server.

How it works
- Vite dev server runs on 5173 and proxies assets and pages to http://localhost:3001.
- Routes map to the original HTML paths. The PageLoader component loads each HTML and injects its body content into React.
- The original stylesheet `/css/style.css` and legacy `/js/script.js` are reused to maintain 1:1 look and behavior.

Run locally
1. Start the backend (from repo root): npm start
2. Start the React app (from `client`): npm install; npm run dev

Open http://localhost:5173

Build
- npm run build in `client` outputs to `client/dist`.

Notes
- Keep the backend static files in `public/` as-is for visual parity.
- You can incrementally convert sections into native React components later.
