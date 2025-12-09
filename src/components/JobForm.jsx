import { useEffect, useState } from "react";

/**
 * Reusable form for creating & editing jobs
 * - initialValues: object with default values for each field
 * - onSubmit: function called with form data when user submits
 * - submitLabel: text for the submit button ("Save" / "Update")
 */
export default function JobForm({ initialValues, onSubmit, submitLabel }) {
  const [company, setCompany] = useState(initialValues.company || "");
  const [position, setPosition] = useState(initialValues.position || "");
  const [status, setStatus] = useState(initialValues.status || "Applied");
  const [location, setLocation] = useState(initialValues.location || "");
  const [appliedDate, setAppliedDate] = useState(initialValues.appliedDate || "");

  // If initialValues change (e.g. when editing), update the form fields
  useEffect(() => {
    setCompany(initialValues.company || "");
    setPosition(initialValues.position || "");
    setStatus(initialValues.status || "Applied");
    setLocation(initialValues.location || "");
    setAppliedDate(initialValues.appliedDate || "");
  }, [initialValues]);

  function handleSubmit(e) {
    e.preventDefault();

    const formData = {
      company,
      position,
      status,
      location,
      appliedDate,
    };

    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
      <div style={{ marginBottom: "0.5rem" }}>
        <label>Company</label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginBottom: "0.5rem" }}>
        <label>Position</label>
        <input
          type="text"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          required
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginBottom: "0.5rem" }}>
        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ width: "100%" }}
        >
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div style={{ marginBottom: "0.5rem" }}>
        <label>Location</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginBottom: "0.5rem" }}>
        <label>Applied Date</label>
        <input
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
          style={{ width: "100%" }}
        />
      </div>

      <button type="submit">{submitLabel}</button>
    </form>
  );
}
