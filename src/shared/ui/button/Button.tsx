import clsx from "clsx";
import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "accent";
  size?: "md";
  leadingIcon?: React.ReactNode;
  hideTextOnMobile?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  leadingIcon,
  hideTextOnMobile = false,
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
        styles[`s_${size}`],
        hideTextOnMobile && styles.hideTextOnMobile
      )}
      {...rest}
    >
      {leadingIcon}
      {children && <span className={styles.buttonText}>{children}</span>}
    </button>
  );
}
