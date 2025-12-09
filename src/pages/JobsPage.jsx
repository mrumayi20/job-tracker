import { useState } from "react";
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobsContext.jsx";

export default function JobsPage() {
  const { jobs, deleteJob } = useJobs();

  // 🔹 New: UI state for search and status filter
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // 🔹 Derived list: apply filters on top of jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(searchText.toLowerCase()) ||
      job.position.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ? true : job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h2>All Jobs</h2>

      {/* 🔹 Filter section */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginTop: "0.5rem",
          marginBottom: "1rem",
          alignItems: "center",
        }}
      >
        {/* Search input */}
        <input
          type="text"
          placeholder="Search by company or position"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ padding: "0.4rem", flex: 1 }}
        />

        {/* Status dropdown */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: "0.4rem" }}
        >
          <option value="All">All statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <p>No jobs match your filters.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "1rem",
          }}
        >
          <thead>
            <tr>
              <th style={{ borderBottom: "1px solid #ddd", textAlign: "left" }}>
                Company
              </th>
              <th style={{ borderBottom: "1px solid #ddd", textAlign: "left" }}>
                Position
              </th>
              <th style={{ borderBottom: "1px solid #ddd", textAlign: "left" }}>
                Status
              </th>
              <th style={{ borderBottom: "1px solid #ddd", textAlign: "left" }}>
                Location
              </th>
              <th style={{ borderBottom: "1px solid #ddd", textAlign: "left" }}>
                Applied Date
              </th>
              <th style={{ borderBottom: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((job) => (
              <tr key={job.id}>
                <td style={{ padding: "0.5rem 0" }}>{job.company}</td>
                <td>{job.position}</td>
                <td>{job.status}</td>
                <td>{job.location}</td>
                <td>{job.appliedDate}</td>
                <td>
                  <Link
                    to={`/jobs/${job.id}/edit`}
                    style={{ marginRight: "0.5rem" }}
                  >
                    Edit
                  </Link>
                  <button onClick={() => deleteJob(job.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
