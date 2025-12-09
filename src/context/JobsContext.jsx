import React, { createContext, useContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

// 1. Create the context object with the help of createContext method
// why context? Any page (Dashboard, Jobs, Add/Edit) can access jobs without props.
const JobsContext = createContext();

// 2. Example initial jobs (dummy data)
const initialJobs = [
  {
    id: "1",
    company: "Google",
    position: "Software Engineer",
    status: "Applied",
    location: "Remote",
    appliedDate: "2025-11-01",
  },
  {
    id: "2",
    company: "Microsoft",
    position: "Full Stack Developer",
    status: "Interviewing",
    location: "Bangalore",
    appliedDate: "2025-11-05",
  },
];

// 3. Provider component: wraps the app and provides value
//holds the actual jobs state and functions.
export function JobsProvider({ children }) {
  //custome hook useLocalStorage to persist jobs in localStorage
  //When the app loads, jobs come from localStorage if available. If localStorage is empty → use initial dummy data.
  const [jobs, setJobs] = useLocalStorage("jobs", initialJobs);

  //addJob / updateJob / deleteJob → centralize CRUD logic.

  // Add job
  function addJob(job) {
    setJobs((prev) => [...prev, job]);
  }

  // Update job
  function updateJob(updatedJob) {
    setJobs((prev) =>
      prev.map((job) => (job.id === updatedJob.id ? updatedJob : job))
    );
  }

  // Delete job
  function deleteJob(id) {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  }

  // helper to find a job by id
  function getJobById(id) {
    return jobs.find((job) => job.id === id);
  }

  const value = {
    jobs,
    addJob,
    updateJob,
    deleteJob,
    getJobById,
  };

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

// 4. Custom hook to use this context
//useJobs() custom hook → clean API for components, instead of calling useContext(JobsContext) everywhere.
export function useJobs() {
  const context = useContext(JobsContext);
  if (!context) {
    throw new Error("useJobs must be used within a JobsProvider");
  }
  return context;
}
