// "filled" = solid gold, "outline" = just a border. className lets a page override the default gold color when needed.
type ButtonProps = {
  variant?: "filled" | "outline";
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

export default function Button({
  variant = "outline",
  children,
  onClick,
  className = "",
}: ButtonProps) {
  // shared by both variants
  const baseStyles = "px-6 py-3 text-sm cursor-pointer";

  // picks styles based on variant
  const variantStyles =
    variant === "filled"
      ? "bg-[#c9a961] text-black"
      : "border border-[#c9a961] text-[#c9a961]";

  return (
    <button
      onClick={onClick}
      // className comes last, and can use ! to force-override a color from variantStyles (example: BookSuggestion's darker gold)
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  );
}
