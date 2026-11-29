import "./Button.css";

const variants = {
  linkedin:
    "linkedin-link btn-sm mt-4 border-2 border-[#005893] bg-white dark:border-white dark:bg-[#004471]",
  portal:
    "portal-link btn-sm mt-3 border-2 border-black bg-white dark:border-white dark:bg-black",
  icon: "btn-ghost btn-square focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
};

export function Button({
  href,
  icon,
  children,
  ariaLabel,
  variant,
  className = "",
  target = "_blank",
  type = "button",
  includeThemeQuery = false,
  onClick,
}) {
  const variantClassName = variants[variant];
  if (!variantClassName) {
    throw new Error(`Unknown button variant: ${variant}`);
  }

  const Element = href ? "a" : "button";
  const handleClick = (event) => {
    if (href && includeThemeQuery) {
      const selectedTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const url = new URL(href);
      url.searchParams.set("theme", selectedTheme);
      event.currentTarget.href = url.toString();
    }

    onClick?.(event);
  };

  return (
    <Element
      className={`btn ${variantClassName} ${className}`}
      href={href}
      target={href ? target : undefined}
      rel={href && target === "_blank" ? "noopener noreferrer" : undefined}
      type={href ? undefined : type}
      aria-label={ariaLabel}
      onClick={includeThemeQuery || onClick ? handleClick : undefined}
    >
      {icon && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}
      {children != null && <span className="relative top-px leading-none">{children}</span>}
    </Element>
  );
}
