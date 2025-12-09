import { Routes, Route, Link } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage.jsx";
import JobsPage from "./pages/JobsPage.jsx";
import AddJobPage from "./pages/AddJobPage.jsx";
import EditJobPage from "./pages/EditJobPage.jsx";

//Defines the main navigation & routes
//Concepts Used: React Router knowledge: routes, dynamic route (:id), navigation.
export default function App() {
  return (
    <div className="app">
      <header
        style={{
          padding: "1rem",
          borderBottom: "1px solid #ddd",
          marginBottom: "1rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Job Application Tracker</h1>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/">Dashboard</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/jobs/new">Add Job</Link>
        </nav>
      </header>

      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/new" element={<AddJobPage />} />
          <Route path="/jobs/:id/edit" element={<EditJobPage />} />
        </Routes>
      </main>
    </div>
  );
}
