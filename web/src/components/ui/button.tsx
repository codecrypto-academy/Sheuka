"use client";

import * as React from "react";

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  const { className = "", children, ...rest } = props;
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-gray-50 active:bg-gray-100 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
