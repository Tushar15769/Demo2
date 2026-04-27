import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <div className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          EventPro
        </h1>

        <div className="flex gap-8 text-sm">
          <Link
            to="/"
            className={`${
              pathname === "/" ? "text-white" : "text-gray-400"
            } hover:text-white`}
          >
            Home
          </Link>

          <Link
            to="/events"
            className={`${
              pathname === "/events" ? "text-white" : "text-gray-400"
            } hover:text-white`}
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}