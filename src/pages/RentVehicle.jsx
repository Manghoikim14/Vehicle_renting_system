import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/RentVehicle.css";

function RentVehicle() {

  const availableVehicles = [
    {
      id: 1,
      number: "MN01AB1234",
      name: "Swift",
    },
    {
      id: 2,
      number: "MN01CD5678",
      name: "Thar",
    },
    {
      id: 3,
      number: "MN01EF9012",
      name: "Activa",
    },
  ];

  return (
    <DashboardLayout>
      <div className="rent-container">
        <h1>Rent Vehicle</h1>

        <form className="rent-form">
<div className="form-group">
  <label>Customer ID</label>
  <input
    type="text"
    placeholder="Enter customer ID"
  />
</div>
          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              placeholder="Enter customer name"
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              placeholder="Enter phone number"
            />
          </div>

          <div className="form-group">
            <label>Select Vehicle</label>

            <select>
              <option value="">Select Vehicle</option>

              {availableVehicles.map((vehicle) => (
                <option
                  key={vehicle.id}
                  value={vehicle.id}
                >
                  {vehicle.number} - {vehicle.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Rent Date</label>
            <input type="date" />
          </div>

          <div className="form-group">
            <label>Expected Return Date</label>
            <input type="date" />
          </div>

          <button className="rent-btn">
            Rent Vehicle
          </button>

        </form>
      </div>
    </DashboardLayout>
  );
}

export default RentVehicle;