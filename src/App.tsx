import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ReportsProvider } from "./context/ReportsContext";
import Index from "./pages/Index";

const App = () => (
  <ReportsProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
      </Routes>
    </BrowserRouter>
  </ReportsProvider>
);

export default App;