import clsx from "clsx";
import styles from "./TextInput.module.css";

export default function TextInput({
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={clsx(styles.input, className)} {...rest} />;
}
