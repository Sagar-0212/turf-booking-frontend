import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Home = () => {
  const { role, email, isAuthenticated } = useAuth();

  // Guest Landing View
  if (!isAuthenticated()) {
    return (
      <div className="w-full max-w-lg text-center animate-fade-in">
        <div className="glass-panel p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Ambient header glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-indigo-500/10 blur-2xl rounded-full pointer-events-none"></div>

          <div className="mb-6 flex justify-center">
            <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              {/* Field/Map Icon */}
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7m0 13l6-3m-6 3V7m5 10l4.553 2.276A1 1 0 0 0 21 18.382V7.618a1 1 0 0 0-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl font-black text-white tracking-tight mb-3">
            Book Your Ideal Turf
          </h1>

          <p className="text-slate-400 text-sm font-medium mb-8 leading-relaxed">
            Welcome to TurfPlay. Reserve premium sports arenas, explore schedules, and lock slot bookings in just a few clicks.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold text-white transition-all shadow-lg shadow-emerald-950/20 active:scale-95 select-none"
            >
              Sign In to Book
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700/80 font-bold text-slate-200 transition-all active:scale-95 select-none"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Logged In Dashboard View
  return (
    <div className="w-full max-w-lg text-center animate-fade-in">
      <div className="glass-panel p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Decorative ambient backdrop filter glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-emerald-500/10 blur-2xl rounded-full pointer-events-none"></div>

        <div className="mb-6 flex justify-center">
          <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-black text-white tracking-tight mb-2">
          Login Successful
        </h1>

        <p className="text-slate-400 text-sm font-medium mb-6">
          Welcome back to the Turf Booking Platform.
        </p>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-left space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400 font-semibold">Account Email</span>
            <span className="text-slate-200 font-bold">{email}</span>
          </div>
          <div className="flex justify-between items-center text-sm border-t border-slate-800/80 pt-2">
            <span className="text-slate-400 font-semibold">Permissions Role</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
              {role}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-6 italic">
          Phase 1 is complete. Turf pages, slot bookings, and schedules will be added in Phase 2.
        </p>
      </div>
    </div>
  );
};

export default Home;
