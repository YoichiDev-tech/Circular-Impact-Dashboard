import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-900/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
      
      {/* Brand */}
      <Link to="/" className="text-xl font-bold text-cyan-400">
        Recorra Prototype
      </Link>

      {/* Links */}
      <div className="flex gap-6 text-gray-300 text-sm">
        <Link
          to="/"
          className="hover:text-white transition-colors"
        >
          Dashboard
        </Link>

        <Link
          to="/estimator"
          className="hover:text-white transition-colors"
        >
          Estimator
        </Link>

        <Link
          to="/game"
          className="hover:text-white transition-colors"
        >
          Game
        </Link>
      </div>
    </nav>
  );
}