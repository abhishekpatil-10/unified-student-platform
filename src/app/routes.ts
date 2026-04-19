import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import FuturePredictor from "./pages/FuturePredictor";
import EducationLoan from "./pages/EducationLoan";
import OpportunitiesHub from "./pages/OpportunitiesHub";
import AIChat from "./pages/AIChat";
import Dashboard from "./pages/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LandingPage },
      { path: "predictor", Component: FuturePredictor },
      { path: "loans", Component: EducationLoan },
      { path: "opportunities", Component: OpportunitiesHub },
      { path: "chat", Component: AIChat },
      { path: "dashboard", Component: Dashboard },
    ],
  },
]);
