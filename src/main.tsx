// Starts Tono.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/anton/latin-400.css";
import "@fontsource/bowlby-one/latin-400.css";
import "@fontsource/caprasimo/latin-400.css";
import "@fontsource/yellowtail/latin-400.css";
import { App } from "./app";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
