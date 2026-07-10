import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <main className="p-8 flex-1 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;