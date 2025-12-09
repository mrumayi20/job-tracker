import { useJobs } from "../context/JobsContext.jsx";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function DashboardPage() {
  const { jobs } = useJobs();

  const total = jobs.length;
  const appliedCount = jobs.filter((j) => j.status === "Applied").length;
  const interviewingCount = jobs.filter(
    (j) => j.status === "Interviewing"
  ).length;
  const offerCount = jobs.filter((j) => j.status === "Offer").length;
  const rejectedCount = jobs.filter((j) => j.status === "Rejected").length;

  // 🔹 Prepare data in the format Recharts expects: an array of objects
  const chartData = [
    { status: "Applied", count: appliedCount },
    { status: "Interviewing", count: interviewingCount },
    { status: "Offer", count: offerCount },
    { status: "Rejected", count: rejectedCount },
  ];

  return (
    <div>
      <h2>Dashboard</h2>

      {/* Simple stats summary */}
      <p>Total applications: {total}</p>
      <ul>
        <li>Applied: {appliedCount}</li>
        <li>Interviewing: {interviewingCount}</li>
        <li>Offer: {offerCount}</li>
        <li>Rejected: {rejectedCount}</li>
      </ul>

      {/* 🔹 Chart section */}
      <h3 style={{ marginTop: "2rem" }}>Applications by Status</h3>
      <BarChart
        width={500}
        height={300}
        data={chartData}
        style={{ marginTop: "1rem" }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="status" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="count" />
      </BarChart>
    </div>
  );
}
