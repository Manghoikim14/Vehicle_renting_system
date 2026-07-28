

import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/ReturnVehicle.css";

function ReturnVehicle() {

  const rentedVehicles = [
    {
      id: 1,
      number: "MN01CD5678",
      name: "Thar",
      customerId: "CUST001",
      customerName: "Rahul",
      rentDate: "2026-07-10",
      pricePerDay: 3000,
    },
    {
      id: 2,
      number: "MN01XY4567",
      name: "Swift",
      customerId: "CUST002",
      customerName: "Amit",
      rentDate: "2026-07-15",
      pricePerDay: 1500,
    },
  ];


  return (
    <DashboardLayout>

      <div className="return-container">

        <h1>Return Vehicle</h1>

        <form className="return-form">

          <div className="form-group">
            <label>Select Vehicle</label>

            <select>
              <option value="">
                Select Vehicle
              </option>

              {rentedVehicles.map((vehicle) => (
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
            <label>Customer ID</label>
            <input
              type="text"
              value="CUST001"
              readOnly
            />
          </div>


          <div className="form-group">
            <label>Customer Name</label>
            <input
              type="text"
              value="Rahul"
              readOnly
            />
          </div>


          <div className="form-group">
            <label>Rent Date</label>
            <input
              type="date"
              value="2026-07-10"
              readOnly
            />
          </div>


          <div className="form-group">
            <label>Return Date</label>
            <input type="date" />
          </div>


          <div className="form-group">
            <label>Total Amount</label>
            <input
              type="text"
              placeholder="Calculated automatically"
              readOnly
            />
          </div>


          <button className="return-btn">
            Return Vehicle
          </button>


        </form>

      </div>

    </DashboardLayout>
  );
}

export default ReturnVehicle;