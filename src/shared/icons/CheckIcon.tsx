import type { IconProps } from "./types";

export default function CheckIcon({
  size = 16,
  color = "var(--slate-500)",
  className,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ color }}
    >
      <title>check</title>
      <path
        d="M2 7L6.5 11.5L14 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
