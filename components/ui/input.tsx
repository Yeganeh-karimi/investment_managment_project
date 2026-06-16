"use client";

import * as React from "react";

export function Input(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      {...props}
      className="
        w-full h-11 px-4 rounded-lg
        border border-border
        bg-surface
        text-foreground
        placeholder:text-text-muted
        focus:outline-none focus:border-primary
        transition
      "
    />
  );
}