import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/AddVehicle.css";

function AddVehicle() {
  return (
    <DashboardLayout>
      <div className="add-vehicle-container">
        <h1>Add New Vehicle</h1>

        <form className="vehicle-form">

          <div className="form-group">
            <label>Vehicle Name</label>
            <input
              type="text"
              placeholder="Enter vehicle name"
            />
          </div>

          <div className="form-group">
            <label>Vehicle Number</label>
            <input
              type="text"
              placeholder="Enter vehicle number"
            />
          </div>

          <div className="form-group">
            <label>Vehicle Type</label>
            <select>
              <option>Car</option>
              <option>Bike</option>
              <option>Scooter</option>
              <option>Bus</option>
            </select>
          </div>

          

          <div className="form-group">
            <label>Model</label>
            <input
              type="text"
              placeholder="Enter model"
            />
          </div>

          

          <div className="form-group">
            <label>Price Per Day (₹)</label>
            <input
              type="number"
              placeholder="1000"
            />
          </div>

          
          <button type="submit" className="save-btn">
            Save Vehicle
          </button>

        </form>
      </div>
    </DashboardLayout>
  );
}

export default AddVehicle;