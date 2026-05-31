// src/components/ui/Button.js

import Link from "next/link";

export default function Button({
  label,
  href,
  variant = "primary",
  className = "",
}) {
  const variants = {
    primary:
      "bg-main text-white hover:-translate-y-px hover:bg-main/90 hover:shadow-md",
    secondary:
      "bg-transparent text-main border border-text hover:border-[#94a3b8] hover:bg-[#f8fafc]",
    "secondary-white":
      "bg-white text-text hover:-translate-y-px hover:shadow-md",
    ghost:
      "bg-transparent text-text border border-[#1a2b4a]/30 hover:border-[#1a2b4a]",
    "ghost-white":
      "bg-transparent text-white border border-white/30 hover:border-white/70",
  };

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full transition-all duration-200 max-sm:text-xs ${variants[variant]} ${className}`}
    >
      {label}
      <svg
        className="transition-transform duration-200 group-hover:translate-x-[3px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="14"
        height="14"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}
