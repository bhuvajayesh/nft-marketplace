"use client";

import React, { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonBorder extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export default function ButtonBorder({
  children,
  className = "",
  ...props
}: ButtonBorder) {
  return (
    <button
      className={`py-5 flex items-center gap-3 cursor-pointer bg-transparent border-2 border-[#A259FF] h-[60px] font-semibold rounded-[20px] leading-none hover:bg-white hover:text-[#A259FF] transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
