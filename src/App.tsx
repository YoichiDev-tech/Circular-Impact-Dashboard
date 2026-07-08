import { Link } from "react-router-dom";

// temporary navigation bar for testing purposes, 
// will be removed when the dashboard is implemented
export default function App() {
  return (
    <nav className="p-4 bg-gray-900 text-white flex gap-4">
      <Link to="/">Dashboard</Link>
      <Link to="/estimator">Estimator</Link>
    </nav>
  );
}