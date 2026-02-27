import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <h1>Navbar</h1>

      <nav>
        <ul>
          <li>
            <Link to="/Dashboard">Home</Link>
          </li>

          <li>
            <Link to="/Servicios">Detalles</Link>
          </li>

          <li>
            <Link to="/Portafolio">Producto</Link>

            <li>
                <Link to="/Soporte">Soporte</Link>
            </li>
            <li>
                <Link to="/proyecto/123">Proyecto 123</Link>
            </li>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;