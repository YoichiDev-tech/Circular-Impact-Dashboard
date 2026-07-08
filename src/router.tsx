import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Estimator from "./pages/Estimator";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/estimator",
    element: <Estimator />,
  },
]);