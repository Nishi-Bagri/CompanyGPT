function StatCard({
  title,
  value,
  icon,
  color = "bg-blue-600",
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-slate-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

        </div>

        <div
          className={`w-14 h-14 rounded-xl ${color} text-white flex items-center justify-center text-2xl`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default StatCard;