// Homework Task 1 — reusable Button
// variant: primary | secondary | danger   size: sm | md | lg
// ...rest collects every other prop (onClick, disabled, type...) and passes it to <button>
function Button({ label, variant = "primary", size = "md", icon, ...rest }) {
  return (
    <button type="button" className={`btn btn--${variant} btn--${size}`} {...rest}>
      {/* Optional icon: only rendered when the prop is given */}
      {icon && <span className="btn__icon">{icon}</span>}
      {label}
    </button>
  );
}

export default Button;
