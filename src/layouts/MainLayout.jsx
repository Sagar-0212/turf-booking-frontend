import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-slate-900">
      {/* Background radial glow accents */}
      <div className="bg-glow bg-glow-emerald"></div>
      <div className="bg-glow bg-glow-indigo"></div>

      <Navbar />

      {/* Main page wrapper */}
      <main className="flex-1 flex flex-col justify-center items-center w-full max-w-7xl mx-auto px-4 py-12 relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
