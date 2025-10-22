"use client";
import clsx from "clsx";
import CheckboxCheckedIcon from "@/shared/icons/CheckboxCheckedIcon";
import CheckboxUncheckedIcon from "@/shared/icons/CheckboxUncheckedIcon";
import styles from "./TOdoItem.module.css";

interface TodoItemProps {
  memo?: string;
  isCompleted: boolean;
  onChange?: (checked: boolean) => void;
}

export default function TodoItem({
  memo,
  isCompleted,
  onChange,
}: TodoItemProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    onChange?.(checked);
  };

  return (
    <li className={clsx(styles.todoItem, isCompleted && styles.completed)}>
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={handleChange}
          className={styles.hiddenInput}
        />
        {isCompleted ? (
          <CheckboxCheckedIcon size={32} />
        ) : (
          <CheckboxUncheckedIcon size={32} />
        )}
      </label>
      <span className={styles.memo}>{memo}</span>
    </li>
  );
}
