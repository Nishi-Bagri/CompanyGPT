function WelcomeBanner({ employee }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg">
      <h1 className="text-4xl font-bold">
        Welcome back, {employee?.first_name || "Employee"} 👋
      </h1>

      <p className="mt-3 text-blue-100 text-lg">
        Meet <span className="font-bold">SYRA</span>, your AI Assistant.
        Ask questions about HR policies, IT support, leave management,
        employee handbook and company procedures.
      </p>

      <button className="mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition">
        🤖 Ask AI Assistant
      </button>
    </div>
  );
}

export default WelcomeBanner;