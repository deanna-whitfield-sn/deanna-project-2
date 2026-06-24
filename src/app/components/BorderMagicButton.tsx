"use client";

import * as React from "react";

type BorderMagicButtonProps = {
  children: React.ReactNode;
  href?: string;
  target?: string;
  onClick?: () => void;
};

// Aceternity UI — "Border Magic": a spinning conic-gradient border around a
// dark pill. Renders an <a> when given an href, otherwise a <button>.
export function BorderMagicButton({
  children,
  href,
  target,
  onClick,
}: BorderMagicButtonProps) {
  const wrapperClass =
    "relative inline-flex h-12 overflow-hidden rounded-full p-[4px] focus:outline-none focus:ring-2 focus:ring-amber-300/60 focus:ring-offset-2";

  const inner = (
    <>
      <span
        className="absolute inset-[-1000%]"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 50%, #FFE7A8 0%, #C77B5E 25%, #7a4a1f 50%, #C77B5E 75%, #FFE7A8 100%)",
          animation: "border-spin 5s linear infinite",
        }}
      />
      <span
        className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full px-6 py-1 text-sm font-semibold backdrop-blur-3xl"
        style={{
          background: "linear-gradient(180deg, #F2C75C 0%, #D99A2B 100%)",
          color: "#3a2614",
        }}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={wrapperClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={wrapperClass}>
      {inner}
    </button>
  );
}
