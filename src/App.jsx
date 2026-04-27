import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./page/Home.jsx";
import Events from "./page/Events.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
      </Routes>
    </div>
  );
}