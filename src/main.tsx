import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import ServerSidePaginationPOC from "./ServerSidePaginationPOC.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ServerSidePaginationPOC />
  </StrictMode>,
);
