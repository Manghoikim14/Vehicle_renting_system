import { BrowserRouter, Routes, Route } from "react-router-dom";


import Dashboard from "./pages/Dashboard";
import AddVehicle from "./pages/AddVehicle";
import ViewVehicles from "./pages/ViewVehicles";
import RentVehicle from "./pages/RentVehicle";
import ReturnVehicle from "./pages/ReturnVehicle";
import Reports from "./pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Dashboard />} />
        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Vehicle */}
        <Route path="/add-vehicle" element={<AddVehicle />} />
        <Route path="/view-vehicles" element={<ViewVehicles />} />

        {/* Rental */}
        <Route path="/rent-vehicle" element={<RentVehicle />} />
        <Route path="/return-vehicle" element={<ReturnVehicle />} />

        {/* Reports */}
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;