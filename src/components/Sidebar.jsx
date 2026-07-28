import { Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaCar,
  FaList,
  FaKey,
  FaUndo,
  FaChartBar,
} from "react-icons/fa";

import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">🚗 Vehicle Rental</h2>

      <nav>
        <ul>

          <li>
            <Link to="/dashboard">
              <FaTachometerAlt className="icon" />
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/add-vehicle">
              <FaCar className="icon" />
              Add Vehicle
            </Link>
          </li>

          <li>
            <Link to="/view-vehicles">
              <FaList className="icon" />
              View Vehicles
            </Link>
          </li>

          <li>
            <Link to="/rent-vehicle">
              <FaKey className="icon" />
              Rent Vehicle
            </Link>
          </li>

          <li>
            <Link to="/return-vehicle">
              <FaUndo className="icon" />
              Return Vehicle
            </Link>
          </li>

          <li>
            <Link to="/reports">
              <FaChartBar className="icon" />
              Reports
            </Link>
          </li>

        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;