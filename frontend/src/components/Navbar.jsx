import {
  HiOutlineBell,
  HiOutlineMagnifyingGlass,
} from "react-icons/hi2";

function Navbar() {
  const employee = JSON.parse(localStorage.getItem("employee"));

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">

      {/* Left */}

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-slate-500 text-sm">
          Welcome back, {employee?.first_name || "Employee"} 👋
        </p>
      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="relative">

          <HiOutlineMagnifyingGlass className="absolute left-3 top-3 text-slate-400" />

          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border rounded-xl w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* Notification */}

        <button className="relative p-3 rounded-xl hover:bg-slate-100">

          <HiOutlineBell className="text-2xl text-slate-600" />

          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></span>

        </button>

        {/* Profile */}

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            {employee?.first_name?.charAt(0) || "E"}
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              {employee?.first_name || "Employee"}
            </p>

            <p className="text-sm text-slate-500">
              {employee?.designation || "Employee"}
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;