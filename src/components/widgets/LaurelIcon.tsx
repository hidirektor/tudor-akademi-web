import React from "react";

interface LaurelProps {
  className?: string;
  side?: "left" | "right" | "both";
  color?: string;
}

export default function LaurelIcon({
  className = "w-6 h-6",
  side = "both",
  color = "var(--color-accent-gold)",
}: LaurelProps) {
  if (side === "left") {
    return (
      <svg
        viewBox="0 0 40 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M35 75C28 65 24 50 25 35C26 22 30 10 38 5"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path d="M25 65C18 64 12 58 10 52C16 52 23 57 25 65Z" fill={color} />
        <path d="M24 48C16 46 10 40 9 34C15 34 22 39 24 48Z" fill={color} />
        <path d="M26 32C19 29 13 22 13 16C19 17 24 23 26 32Z" fill={color} />
        <path d="M30 18C24 14 20 8 21 2C27 4 30 10 30 18Z" fill={color} />
        {/* Inner small leaves */}
        <path d="M28 58C32 55 35 48 35 42C33 46 30 52 28 58Z" fill={color} />
        <path d="M29 42C33 38 36 32 35 26C33 30 30 36 29 42Z" fill={color} />
      </svg>
    );
  }

  if (side === "right") {
    return (
      <svg
        viewBox="0 0 40 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M5 75C12 65 16 50 15 35C14 22 10 10 2 5"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path d="M15 65C22 64 28 58 30 52C24 52 17 57 15 65Z" fill={color} />
        <path d="M16 48C24 46 30 40 31 34C25 34 18 39 16 48Z" fill={color} />
        <path d="M14 32C21 29 27 22 27 16C21 17 16 23 14 32Z" fill={color} />
        <path d="M10 18C16 14 20 8 19 2C13 4 10 10 10 18Z" fill={color} />
        {/* Inner small leaves */}
        <path d="M12 58C8 55 5 48 5 42C7 46 10 52 12 58Z" fill={color} />
        <path d="M11 42C7 38 4 32 5 26C7 30 10 36 11 42Z" fill={color} />
      </svg>
    );
  }

  return (
    <div className="flex items-center gap-1 justify-center">
      <LaurelIcon side="left" className={className} color={color} />
      <LaurelIcon side="right" className={className} color={color} />
    </div>
  );
}
