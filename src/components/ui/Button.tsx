import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "warm";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const Button = ({
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary-500 to-warm-500 text-white hover:shadow-2xl hover:shadow-primary-500/30",
    secondary:
      "bg-gradient-to-r from-secondary-500 to-nature-500 text-white hover:shadow-2xl hover:shadow-secondary-500/30",
    outline:
      "border-2 border-primary-500 text-primary-600 hover:bg-primary-50 hover:shadow-lg",
    ghost: "text-primary-600 hover:bg-primary-50",
    warm: "bg-gradient-to-r from-warm-400 to-primary-400 text-white hover:shadow-2xl hover:shadow-warm-400/30",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
