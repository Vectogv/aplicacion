import Dashboard from "./Dashboard";
import Navbar from "./Navbar";
import Portafolio from "./Portafolio";
import Soporte from "./Soporte";
import Servicios from "./servicios";
import ProyectoDetalle from "./ProyectoDetalle";
import { BrowserRouter, Route, Routes } from "react-router-dom";
function App() {
  return (
    <BrowserRouter>
    <Navbar />

      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/soporte" element={<Soporte />} />
        <Route path="/proyecto/:codigo" element={<ProyectoDetalle />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;