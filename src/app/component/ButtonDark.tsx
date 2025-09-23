"use client";

import React, { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonPurple extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export default function ButtonPurple({
  children,
  className = "",
  ...props
}: ButtonPurple) {
  return (
    <button
      className={`py-3.5 lg:py-5 flex items-center gap-3 cursor-pointer bg-[#A259FF] font-semibold rounded-[20px] leading-none hover:bg-black transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
