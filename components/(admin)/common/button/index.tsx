
import Link from "next/link";
import { ReactNode } from "react";

interface ButtonAdminProps {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  className?: string;
}

const ButtonAdminComponent = ({
  children,
  href,
  type = "button",
  disabled = false,
  loading = false,
  icon,
  className = "",
}: ButtonAdminProps) => {
  const baseClass = `
    inline-flex h-11 shrink-0 items-center justify-center gap-2
    rounded-xl bg-(--logo-color) px-5 text-sm font-semibold
    text-white transition-all duration-200 ease-out
    hover:-translate-y-0.5 hover:shadow-lg
    hover:shadow-(--logo-color)/30
    active:translate-y-0
    disabled:cursor-not-allowed disabled:opacity-70
    cursor-pointer
    ${className}
  `;

  const content = (
    <>
      {loading ? (
        <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      ) : (
        icon
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClass} ${disabled ? "pointer-events-none opacity-70" : ""}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={baseClass}
    >
      {content}
    </button>
  );
};

export default ButtonAdminComponent;
