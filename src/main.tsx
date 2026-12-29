import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;

// The production page is already rendered into index.html at build time
// (scripts/prerender.mjs), so React only attaches to it. The dev server
// starts from an empty root and renders normally.
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
