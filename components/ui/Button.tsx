// "filled" = solid gold, "outline" = just a border. className lets a page override the default gold color when needed.
type ButtonProps = {
  variant?: "filled" | "outline";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

export default function Button({
  variant = "outline",
  children,
  onClick,
  disabled,
  className = "",
}: ButtonProps) {
  // shared by both variants
  const baseStyles =
    "px-6 py-3 text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  // picks styles based on variant
  const variantStyles =
    variant === "filled"
      ? "bg-gold text-black"
      : "border border-gold text-gold";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      // className comes last, and can use ! to force-override a color from variantStyles (example: BookSuggestion's darker gold)
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  );
}
