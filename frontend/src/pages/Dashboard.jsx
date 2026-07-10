import DashboardLayout from "../layouts/DashboardLayout";

import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import QuickActionCard from "../components/dashboard/QuickActionCard";
import RecentChats from "../components/dashboard/RecentChats";
import RecentDocuments from "../components/dashboard/RecentDocuments";
import CompanyUpdates from "../components/dashboard/CompanyUpdates";
import StatCard from "../components/dashboard/StatCard";

import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineBookOpen,
  HiOutlineDocumentText,
  HiOutlineChartBar,
} from "react-icons/hi2";

function Dashboard() {
  // Temporary role
  // Later this will come from login/JWT
  const role = "HR";

  const employee = JSON.parse(localStorage.getItem("employee"));

  const chats = [
    { id: 1, title: "Leave Policy" },
    { id: 2, title: "IT Support" },
    { id: 3, title: "Holiday Calendar" },
  ];

  const documents = [
    { id: 1, title: "Employee Handbook.pdf" },
    { id: 2, title: "HR Policy.pdf" },
    { id: 3, title: "IT Policy.pdf" },
  ];

  const updates = [
    { id: 1, title: "New Leave Policy Published" },
    { id: 2, title: "Office Timing Updated" },
    { id: 3, title: "Holiday Calendar Released" },
  ];

  return (
    <DashboardLayout>

      {/* Welcome Banner */}

      <WelcomeBanner employee={employee} />

      {/* HR Dashboard */}

      {role === "HR" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

            <StatCard
              title="AI Chats"
              value="245"
              icon={<HiOutlineChatBubbleLeftRight />}
              color="bg-blue-600"
            />

            <StatCard
              title="Knowledge Base"
              value="18"
              icon={<HiOutlineBookOpen />}
              color="bg-emerald-600"
            />

            <StatCard
              title="Documents"
              value="56"
              icon={<HiOutlineDocumentText />}
              color="bg-orange-500"
            />

            <StatCard
              title="Reports"
              value="8"
              icon={<HiOutlineChartBar />}
              color="bg-purple-600"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-8">

            <RecentDocuments documents={documents} />

            <CompanyUpdates updates={updates} />

          </div>
        </>
      )}

      {/* Employee Dashboard */}

      {role === "EMPLOYEE" && (
        <>
          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <QuickActionCard
              title="Ask AI Assistant"
              description="Start a conversation with SYRA."
              icon={<HiOutlineChatBubbleLeftRight />}
              color="bg-blue-600"
            />

            <QuickActionCard
              title="View Chat History"
              description="Continue previous conversations."
              icon={<HiOutlineBookOpen />}
              color="bg-green-600"
            />

          </div>

          <div className="mt-8">

            <RecentChats chats={chats} />

          </div>

          <div className="mt-8">

            <CompanyUpdates updates={updates} />

          </div>
        </>
      )}

    </DashboardLayout>
  );
}

export default Dashboard;