import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReportsProvider } from "./context/ReportsContext";
import Index from "./pages/Index";
import { IdentityProvider } from "./context/IdentityContext";
import Devlog from "./pages/Devlog";
import About from "./pages/About";
import Feedback from "./pages/Feedback";

const App = () => (
  <IdentityProvider>
    <ReportsProvider>
      <BrowserRouter>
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