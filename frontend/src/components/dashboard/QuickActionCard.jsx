function QuickActionCard({
  title,
  description,
  icon,
  color = "bg-blue-600",
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 text-left border border-slate-100"
    >
      <div
        className={`w-14 h-14 rounded-xl ${color} text-white flex items-center justify-center text-2xl mb-5`}
      >
        {icon}
      </div>

      <h3 className="text-xl font-semibold text-slate-800">
        {title}
      </h3>

      <p className="text-slate-500 mt-2">
        {description}
      </p>
    </button>
  );
}

export default QuickActionCard;