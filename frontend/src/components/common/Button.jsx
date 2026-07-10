import { HiOutlineArrowRight } from "react-icons/hi2";

function Button({
  children,
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        w-full
        flex
        items-center
        justify-center
        gap-2
        bg-blue-600
        hover:bg-blue-700
        text-white
        font-semibold
        py-3
        rounded-xl
        shadow-lg
        hover:shadow-xl
        hover:scale-[1.02]
        active:scale-95
        transition-all
        duration-300
        disabled:opacity-60
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {loading ? (
        "Logging in..."
      ) : (
        <>
          {children}
          <HiOutlineArrowRight className="text-lg" />
        </>
      )}
    </button>
  );
}

export default Button;