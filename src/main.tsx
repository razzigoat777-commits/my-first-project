
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App/App";
import { SiteContentProvider } from "./SiteContent";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteContentProvider>
      <App />
    </SiteContentProvider>
  </StrictMode>
);
