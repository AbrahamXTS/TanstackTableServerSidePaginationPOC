import { ChakraProvider } from "@chakra-ui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ServerSidePaginationPOC } from "./ServerSidePaginationPOC.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider>
      <QueryClientProvider client={queryClient}>
        <ServerSidePaginationPOC />
      </QueryClientProvider>
    </ChakraProvider>
  </StrictMode>,
);
