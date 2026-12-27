// Starts Tono.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Opening } from "@/features/opening/opening";
import "@fontsource-variable/figtree";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Opening />
  </StrictMode>,
);
