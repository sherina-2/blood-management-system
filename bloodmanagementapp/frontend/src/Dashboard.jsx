import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>🩸 Blood Bank</h2>

        <button>Donors</button>
        <button>Requests</button>
        <button>Logout</button>
      </div>

      <div className="main-content">

        <h1>Dashboard</h1>

        <div className="card-container">

          <div className="card">
            <h2>Total Donors</h2>
            <p>120</p>
          </div>

          <div className="card">
            <h2>Blood Requests</h2>
            <p>35</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;