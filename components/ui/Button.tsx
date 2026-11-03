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
    "px-6 py-3 text-sm font-medium tracking-wide cursor-pointer transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  // picks styles based on variant, with a hover effect for each
  const variantStyles =
    variant === "filled"
      ? "bg-gold text-night border border-gold hover:bg-gold/80"
      : "border border-gold text-gold hover:bg-gold hover:text-night";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      // className comes last, and can use ! to force-override a color from variantStyles
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {children}
    </button>
  );
}
