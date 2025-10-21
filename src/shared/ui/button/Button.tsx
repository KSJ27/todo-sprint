import clsx from "clsx";
import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "accent";
  size?: "md";
  leadingIcon?: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  leadingIcon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={clsx(
        styles.button,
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
