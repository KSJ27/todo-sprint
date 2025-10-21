import type { IconProps } from "./types";

export default function CheckboxCheckedIcon({
  size = 32,
  color = "white",
  className,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ color }}
    >
      <title>checked checkbox</title>
      <circle cx="16" cy="16" r="16" fill="#7C3AED" />
      <path
        d="M8 16.2857L13.8182 22L24 12"
        stroke="currentColor"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
