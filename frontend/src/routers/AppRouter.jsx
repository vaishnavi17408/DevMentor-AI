import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Resume from "../pages/Resume";
import Interview from "../pages/Interview";
import Statistics from "../pages/Statistics";
import JobMatch from "../pages/JobMatch";
import ProtectedRoute from "../components/ProtectedRoute";
import Roadmap from "../pages/Roadmap";
import CareerCoach from "../pages/CareerCoach";
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume"
          element={
            <ProtectedRoute>
              <Resume />
            </ProtectedRoute>
          }
        />

        <Route
          path="/interview"
          element={
            <ProtectedRoute>
              <Interview />
            </ProtectedRoute>
          }
        />

        {/* Statistics Page */}
        <Route
          path="/statistics"
          element={
            <ProtectedRoute>
              <Statistics />
            </ProtectedRoute>
          }
        />
        <Route
  path="/job-match"
  element={
    <ProtectedRoute>
      <JobMatch />
    </ProtectedRoute>
  }
/>
<Route
  path="/roadmap"
  element={
    <ProtectedRoute>
      <Roadmap />
    </ProtectedRoute>
  }
/>
<Route
  path="/career-coach"
  element={
    <ProtectedRoute>
      <CareerCoach />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;