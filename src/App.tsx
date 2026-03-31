import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReportsProvider } from "./context/ReportsContext";
import Index from "./pages/Index";
import { IdentityProvider } from "./context/IdentityContext";
import Devlog from "./pages/Devlog";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
import { Toaster } from "sonner";

const App = () => (
  <IdentityProvider>
    <ReportsProvider>
      <BrowserRouter>
        <Toaster
          theme="dark"
          position="top-center"
          toastOptions={{
            style: {
              background: "rgba(2, 6, 23, 0.78)",
              color: "rgba(255,255,255,0.92)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
            },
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

export default App;