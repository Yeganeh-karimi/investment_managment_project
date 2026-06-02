import React from "react";

type IconProps = {
  size?: number;
  className?: string;
};

export default function AllInclusiveIcon({
  size = 24,
  className = "",
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.6 6.62c-1.44 0-2.84.66-3.77 1.7L12 12l-2.83-3.68A5.02 5.02 0 0 0 5.4 6.62C3 6.62 1 8.56 1 11s2 4.38 4.4 4.38c1.44 0 2.84-.66 3.77-1.7L12 12l2.83 3.68a5.02 5.02 0 0 0 3.77 1.7C21 17.38 23 15.44 23 13s-2-4.38-4.4-4.38z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}