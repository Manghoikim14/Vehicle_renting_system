import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/ViewVehicles.css";

function ViewVehicles() {
  const vehicles = [
    {
      id: 1,
      number: "MN01AB1234",
      name: "Swift",
      type: "Car",
      brand: "Maruti Suzuki",
      price: 1500,
      status: "Available",
    },
    {
      id: 2,
      number: "MN01CD5678",
      name: "Thar",
      type: "Car",
      brand: "Mahindra",
      price: 3000,
      status: "Rented",
    },
    {
      id: 3,
      number: "MN01EF9012",
      name: "Activa",
      type: "Scooter",
      brand: "Honda",
      price: 700,
      status: "Available",
    },
  ];

  return (
    <DashboardLayout>
      <div className="view-container">
        <h1>View Vehicles</h1>

        <input
          type="text"
          placeholder="Search vehicle..."
          className="search-box"
        />

        <table className="vehicle-table">
          <thead>
            <tr>
              <th>Vehicle No</th>
              <th>Name</th>
              <th>Type</th>
              <th>Brand</th>
              <th>Price / Day</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id}>
                <td>{vehicle.number}</td>
                <td>{vehicle.name}</td>
                <td>{vehicle.type}</td>
                <td>{vehicle.brand}</td>
                <td>₹{vehicle.price}</td>
                <td>{vehicle.status}</td>

                <td>
                  <button className="edit-btn">Edit</button>

                  <button className="delete-btn">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default ViewVehicles;