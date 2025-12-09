import { useNavigate, useParams } from "react-router-dom";
import { useJobs } from "../context/JobsContext.jsx";
import JobForm from "../components/JobForm.jsx";

export default function EditJobPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById, updateJob } = useJobs();

  const job = getJobById(id);

  if (!job) {
    return <p>Job not found.</p>;
  }

  const initialValues = {
    company: job.company,
    position: job.position,
    status: job.status,
    location: job.location,
    appliedDate: job.appliedDate || "",
  };

  function handleUpdate(formData) {
    const updatedJob = {
      ...job, // keep same id
      ...formData,
    };

    updateJob(updatedJob);
    navigate("/jobs");
  }

  return (
    <div>
      <h2>Edit Job</h2>
      <JobForm
        initialValues={initialValues}
        onSubmit={handleUpdate}
        submitLabel="Update"
      />
    </div>
  );
}
