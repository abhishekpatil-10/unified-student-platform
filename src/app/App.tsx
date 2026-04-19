import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../app/components/Layout";

// Pages
import LandingPage from "./pages/LandingPage";
import OpportunitiesHub from "./pages/OpportunitiesHub";
import EducationLoan from "./pages/EducationLoan";
import FuturePredictor from "./pages/FuturePredictor";
import Dashboard from "./pages/Dashboard";
import AIChat from "./pages/AIChat";
import AuthPage from "./pages/AuthPage";

// Auth
import { AuthProvider, useAuth } from "./context/AuthContext";


// 🔒 Protected Route Component
const ProtectedRoute = ({ children }: any) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" />;
  }

  return children;
};


function App() {
  return (
      <Routes>

        {/* PUBLIC ROUTE */}
        <Route path="/auth" element={<AuthPage />} />

        {/* LAYOUT ROUTES */}
        <Route element={<Layout />}>

          <Route path="/" element={<LandingPage />} />

          <Route path="/predictor" element={<FuturePredictor />} />

          <Route path="/loans" element={<EducationLoan />} />

          <Route path="/opportunities" element={<OpportunitiesHub />} />

          <Route path="/chat" element={<AIChat />} />

          {/* 🔒 PROTECTED DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

        </Route>

      </Routes>
  );
}

export default App;