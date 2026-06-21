"use client";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-12 h-12", 
  lg: "w-16 h-16"
};

export default function Logo({ className = "", size = "md" }: LogoProps) {
  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img 
        src="/uv-logo.png" 
        alt="UVAMAI Logo" 
        className="w-full h-full object-contain"
      />
    </div>
  );
}