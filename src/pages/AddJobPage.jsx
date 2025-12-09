import { useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobsContext.jsx";
import JobForm from "../components/JobForm.jsx";

export default function AddJobPage() {
  const { addJob } = useJobs();
  const navigate = useNavigate();

  const initialValues = {
    company: "",
    position: "",
    status: "Applied",
    location: "",
    appliedDate: "",
  };

  function handleAdd(formData) {
    const newJob = {
      id: Date.now().toString(),
      ...formData,
    };

    addJob(newJob);
    navigate("/jobs");
  }

  return (
    <div>
      <h2>Add Job</h2>
      <JobForm
        initialValues={initialValues}
        onSubmit={handleAdd}
        submitLabel="Save"
      />
    </div>
  );
}
