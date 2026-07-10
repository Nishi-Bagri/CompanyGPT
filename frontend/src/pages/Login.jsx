import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { RiRobot2Fill } from "react-icons/ri";

import {
  HiOutlineBookOpen,
  HiOutlineUserGroup,
  HiOutlineCalendar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineComputerDesktop,
  HiOutlineUser,
  HiOutlineLockClosed,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

import { login } from "../services/authService";

import Button from "../components/common/Button";
import Input from "../components/common/Input";

import heroImage from "../assets/images/companygpt-hero.png";

function FeatureCard({ icon, iconBg, title, description, className }) {
  return (
    <div
      className={`hidden xl:flex absolute bg-white rounded-2xl shadow-xl border border-slate-100 p-4 w-64 gap-3 ${className}`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${iconBg}`}
      >
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-slate-800 text-sm">{title}</h3>

        <p className="text-xs text-slate-500 mt-1">{description}</p>
      </div>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();

  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");

  const [rememberMe, setRememberMe] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Sending:", {
      employee_id: Number(employeeId),
      password,
    });

    try {
      const response = await login({
        employee_id: Number(employeeId),
        password,
      });

      if (response.success) {
        localStorage.setItem("access_token", response.data.access_token);

        localStorage.setItem("refresh_token", response.data.refresh_token);

        localStorage.setItem("employee", JSON.stringify(response.data));

        setMessage("Login Successful!");

        setMessageType("success");

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      }
    } catch (error) {
      console.log(error);

      setMessage("Invalid Employee ID or Password.");

      setMessageType("error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col">
      {/* Header */}
      <header className="pt-6">
        <div className="flex justify-center items-center gap-4">
          <RiRobot2Fill className="text-blue-600 text-6xl" />

          <div>
            <h1 className="text-5xl font-extrabold text-slate-900">
              Company<span className="text-blue-600">GPT</span>
            </h1>

            <p className="text-slate-500 text-lg">
              AI Assistant for Internal Operations
            </p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-10 py-6">
        <div className="w-full max-w-[1700px] grid lg:grid-cols-[1.4fr_0.8fr] gap-4 items-center">
          {/* Hero Section */}

          <div className="hidden lg:flex justify-center relative">
            <img
              src={heroImage}
              alt="CompanyGPT"
              className="w-[1000px] max-w-none object-contain"
            />

            <FeatureCard
              icon={<HiOutlineBookOpen />}
              iconBg="bg-blue-500"
              title="Knowledge Base"
              description="Search company documents instantly."
              className="top-6 left-2"
            />

            <FeatureCard
              icon={<HiOutlineUserGroup />}
              iconBg="bg-purple-500"
              title="HR Policies"
              description="Leave, HR guidelines and benefits."
              className="top-4 right-0"
            />

            <FeatureCard
              icon={<HiOutlineComputerDesktop />}
              iconBg="bg-emerald-500"
              title="IT Support"
              description="Troubleshooting and technical help."
              className="top-1/2 -translate-y-1/2 left-0"
            />

            <FeatureCard
              icon={<HiOutlineCalendar />}
              iconBg="bg-amber-500"
              title="Leave Management"
              description="Track leave and approvals."
              className="top-1/2 -translate-y-1/2 right-0"
            />

            <FeatureCard
              icon={<HiOutlineChatBubbleLeftRight />}
              iconBg="bg-blue-500"
              title="Company Chat"
              description="Ask CompanyGPT anything."
              className="bottom-6 right-10"
            />
          </div>

          {/* Login Card */}

          <div className="flex justify-start xl:justify-center">
            <div className="w-full max-w-lg bg-white rounded-[32px] shadow-2xl border border-slate-100 p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-5 text-3xl">
                  👋
                </div>

                <h2 className="text-3xl font-bold text-slate-900">
                  Welcome Back!
                </h2>

                <p className="text-slate-500 mt-2">
                  Sign in to continue to CompanyGPT
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <Input
                  label="Employee ID"
                  type="number"
                  placeholder="Enter your Employee ID"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  leftIcon={<HiOutlineUser />}
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="Enter your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leftIcon={<HiOutlineLockClosed />}
                  showPasswordToggle
                  required
                />

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="accent-blue-600"
                    />
                    Remember Me
                  </label>

                  <button
                    type="button"
                    className="text-blue-600 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                {message && (
                  <p
                    className={`text-sm font-semibold ${
                      messageType === "success"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {message}
                  </p>
                )}

                <Button type="submit">Login</Button>

                <div className="flex items-center gap-3">
                  <div className="h-px bg-slate-200 flex-1" />

                  <span className="text-xs text-slate-400">OR</span>

                  <div className="h-px bg-slate-200 flex-1" />
                </div>

                <button
                  type="button"
                  className="w-full border border-slate-200 rounded-xl py-3 flex items-center justify-center gap-2 hover:bg-slate-50 transition"
                >
                  <HiOutlineShieldCheck className="text-blue-600 text-xl" />
                  Login with SSO
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-slate-400 text-sm py-5">
        © 2026 CompanyGPT • Internal Employee Portal
      </footer>
    </div>
  );
}

export default Login;
