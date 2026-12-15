import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./index.css";
import App from "./App.jsx";
import { StoreProvider } from "./lib/store.jsx";
import { MotionProvider } from "./components/motion.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <StoreProvider>
        <MotionProvider>
          <App />
        </MotionProvider>
      </StoreProvider>
    </HashRouter>
  </StrictMode>,
);
