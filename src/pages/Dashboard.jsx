import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/Dashboard.css";

function Dashboard() {
  return (
    <DashboardLayout>
      <h1>Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Vehicles</h3>
          <p>25</p>
        </div>

        <div className="card">
          <h3>Available Vehicles</h3>
          <p>18</p>
        </div>

        <div className="card">
          <h3>Rented Vehicles</h3>
          <p>7</p>
        </div>

        <div className="card">
          <h3>Revenue</h3>
          <p>₹0</p>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;