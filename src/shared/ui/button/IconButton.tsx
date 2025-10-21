import clsx from "clsx";
import styles from "./IconButton.module.css";

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "white" | "dark";
  size?: "md";
}

export default function IconButton({
  variant = "white",
  size = "md",
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      className={clsx(
        styles.iconButton,
        className,
        styles[`v_${variant}`],
        styles[`s_${size}`]
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
