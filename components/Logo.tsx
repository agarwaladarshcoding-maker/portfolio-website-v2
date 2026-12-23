import React from "react";

// The A is a gate and the dot is a call passing through it. The same mark is in public/brand.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`logo ${className}`}>
      <path d="M11 54 32 11l21 43" fill="none" stroke="#68B2A0" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="32" cy="43" r="7" fill="#E8B04B" />
    </svg>
  );
}
