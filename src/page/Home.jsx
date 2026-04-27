import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      <div className="text-center max-w-4xl z-10 mt-20">
        <h1 className="text-6xl font-extrabold leading-tight tracking-tight">
          Build, Track & Master
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            Every Event.
          </span>
        </h1>

        <p className="text-gray-400 mt-6 text-lg">
          Design, manage, and optimize your events with precision.  
          A complete system built for control, insights, and performance.
        </p>

        <Link
          to="/events"
          className="inline-block mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold shadow-lg hover:scale-105 transition"
        >
          Launch Dashboard →
        </Link>

        {/* Premium Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {["Real-time Tracking", "Smart Analytics", "Calendar Control"].map(
            (item) => (
              <div
                key={item}
                className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10 hover:bg-white/10 transition"
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}