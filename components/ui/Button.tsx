// "filled" = solid gold, "outline" = just a border, "text" = an underlined text button. className can override the default styles.
type ButtonProps = {
  variant?: "filled" | "outline" | "text";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

// the styles for each variant, with a hover effect for each.
const variantStyles = {
  filled: "px-7 py-3 bg-gold text-night border border-gold hover:bg-gold/80",
  outline:
    "px-7 py-3 border border-gold text-gold hover:bg-gold hover:text-night",
  text: "text-gold underline underline-offset-4 decoration-gold/50 hover:text-cream hover:decoration-cream",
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
      // shared styles first, then the variant, and className last so it can override. inline-flex puts an icon next to the text.
      className={`inline-flex items-center justify-center gap-2 text-base font-medium tracking-wide cursor-pointer transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
