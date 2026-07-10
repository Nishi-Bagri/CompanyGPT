import {
  HiOutlineHome,
  HiOutlineChatBubbleLeftRight,
  HiOutlineBookOpen,
  HiOutlineDocumentText,
  HiOutlineCog6Tooth,
  HiOutlineArrowLeftOnRectangle,
} from "react-icons/hi2";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <HiOutlineHome />,
      path: "/dashboard",
    },
    {
      name: "Company Chat",
      icon: <HiOutlineChatBubbleLeftRight />,
      path: "/chat",
    },
    {
      name: "Knowledge Base",
      icon: <HiOutlineBookOpen />,
      path: "/knowledge-base",
    },
    {
      name: "Documents",
      icon: <HiOutlineDocumentText />,
      path: "/documents",
    },
    {
      name: "Settings",
      icon: <HiOutlineCog6Tooth />,
      path: "/settings",
    },
  ];

  return (
    <aside className="w-72 bg-slate-900 text-white h-screen flex flex-col">

      {/* Logo */}

      <div className="p-6 border-b border-slate-800">

        <h1 className="text-3xl font-bold">
          Company<span className="text-blue-400">GPT</span>
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          Internal AI Assistant
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 px-4 py-6 space-y-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}

      </nav>

      {/* Logout */}

      <div className="p-4 border-t border-slate-800">

        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-600 transition">

          <HiOutlineArrowLeftOnRectangle className="text-xl" />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;