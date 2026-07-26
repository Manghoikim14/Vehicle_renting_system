import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Vehicle Rental</h2>

      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/add-vehicle">Add Vehicle</Link></li>
        <li><Link to="/view-vehicles">View Vehicles</Link></li>
        <li><Link to="/rent-vehicle">Rent Vehicle</Link></li>
        <li><Link to="/return-vehicle">Return Vehicle</Link></li>
        <li><Link to="/reports">Reports</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;