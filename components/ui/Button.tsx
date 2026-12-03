// "filled" = solid gold, "outline" = just a border, "text" = a small underlined text button. className lets a page override the default styles when needed.
type ButtonProps = {
  variant?: "filled" | "outline" | "text";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

// the styles for each variant, with a hover effect for each.
const variantStyles = {
  filled: "px-6 py-3 bg-gold text-night border border-gold hover:bg-gold/80",
  outline:
    "px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-night",
  text: "text-gold underline hover:text-cream",
};

export default function Button({
  variant = "outline",
  children,
  onClick,
  disabled,
  className = "",
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      // the shared styles come first, then the variant, and className last so it can override.
      className={`text-sm font-medium tracking-wide cursor-pointer transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
