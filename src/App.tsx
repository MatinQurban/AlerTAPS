import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReportsProvider } from "./context/ReportsContext";
import Index from "./pages/Index";
import { IdentityProvider } from "./context/IdentityContext";

const App = () => (
  <IdentityProvider>
    <ReportsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
        </Routes>
      </BrowserRouter>
    </ReportsProvider>
  </IdentityProvider>
);

export default App;