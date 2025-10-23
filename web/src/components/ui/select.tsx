import * as React from "react";

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement>
) {
  const { className = "", ...rest } = props;
  return (
    <select
      className={`rounded-md border bg-white px-3 py-1.5 text-sm ${className}`}
      {...rest}
    />
  );
}
