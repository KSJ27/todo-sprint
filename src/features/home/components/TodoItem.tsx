"use client";
import clsx from "clsx";
import type { Item } from "@/lib/types";
import CheckboxCheckedIcon from "@/shared/icons/CheckboxCheckedIcon";
import CheckboxUncheckedIcon from "@/shared/icons/CheckboxUncheckedIcon";
import styles from "./TodoItem.module.css";

interface TodoItemProps {
  item: Item;
  onToggle: () => void;
  isToggling?: boolean;
}

export default function TodoItem({
  item,
  onToggle,
  isToggling = false,
}: TodoItemProps) {
  return (
    <li className={clsx(styles.todoItem, item.isCompleted && styles.completed)}>
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={item.isCompleted}
          onChange={onToggle}
          disabled={isToggling}
          className={styles.hiddenInput}
        />
        {item.isCompleted ? (
          <CheckboxCheckedIcon size={32} />
        ) : (
          <CheckboxUncheckedIcon size={32} />
        )}
      </label>
      <span className={styles.memo}>{item.name}</span>
      {item.memo && <span className={styles.description}>{item.memo}</span>}
    </li>
  );
}
