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


//Qué es una SPA?
//Es un tipo de aplicación web que carga una sola vez el HTML principal y después todo cambia dinámicamente sin recargar la página completa.

//¿Para qué sirve BrowserRouter?
//BrowserRouter permite manejar las rutas de la aplicación de forma dinámica sin recargar la página.

//¿Cuál es la función de Route?
//Route define una ruta específica y el componente que debe mostrarse cuando esa ruta es accedida.

//¿Qué hace useParams?
//useParams permite obtener los parámetros de la URL (como el código del proyecto) dentro de un componente.

//¿Cuándo usarías useNavigate?
//useNavigate se usa para redirigir a otras rutas dentro de la aplicación, por ejemplo, después de hacer un login o al completar un formulario.