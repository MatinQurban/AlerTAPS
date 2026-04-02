import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReportsProvider } from "./context/ReportsContext";
import Index from "./pages/Index";
import { IdentityProvider } from "./context/IdentityContext";
import Devlog from "./pages/Devlog";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
import { Toaster } from "sonner";
import type React from "react";

const App = () => {
  return (
    <IdentityProvider>
      <ReportsProvider>
        <BrowserRouter>
          <Toaster
            theme="dark"
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--surface-strong)",
                color: "var(--app-text)",
                border: "1px solid var(--surface-border)",
                backdropFilter: "blur(12px)",
              } as React.CSSProperties,
            }}
          />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/devlog" element={<Devlog />} />
            <Route path="/about" element={<About />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </BrowserRouter>
      </ReportsProvider>
    </IdentityProvider>
  );
};

export default App;