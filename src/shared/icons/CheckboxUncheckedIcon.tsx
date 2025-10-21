import type { IconProps } from "./types";

export default function CheckboxUncheckedIcon({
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
      <title>unchecked checkbox</title>
      <circle
        cx="16"
        cy="16"
        r="15"
        fill="#FEFCE8"
        stroke="currentColor"
        stroke-width="2"
      />
    </svg>
  );
}
