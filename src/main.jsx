import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { JobsProvider } from "./context/JobsContext.jsx";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter wraps the app → allows us to use <Routes>, <Route>, useNavigate, etc. */}
    <BrowserRouter>
      {/* JobsProvider is our Context Provider → it will hold global job data and actions (add, edit, delete) */}
      {/* Wrapping at the top means any component can access this state, we don't have to pass it down manually with properies */}
      {/* With this we avoid prop drilling*/}
      <JobsProvider>
        <App />
      </JobsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
