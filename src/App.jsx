//import { useEffect } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

import NewsList from "./components/events/NewsList.jsx";

const queryClient = new QueryClient({});

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<NewsList />} />
            <Route path="/popular" element={<NewsList />} />
            <Route path="/date" element={<NewsList />} />
            <Route path="/search" element={<NewsList />} />
            <Route />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}

export default App;
