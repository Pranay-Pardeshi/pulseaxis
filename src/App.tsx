import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PulseAxisApp } from "@/pages/PulseAxisApp";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PulseAxisApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
