import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => navigate("/servicios")}>
        Ir a Servicios
      </button>
    </div>
  );
}
export default Dashboard;