"use client";
import Image from "next/image";
import { useState } from "react";
import AddItemButton from "@/features/home/components/AddItemButton";
import TodoItem from "@/features/home/components/TodoItem";
import {
  useCreateItem,
  useItems,
  useToggleItem,
} from "@/shared/hooks/useItems";
import TextInput from "@/shared/ui/input/TextInput";
import styles from "./page.module.css";

export default function Home() {
  const [newItemName, setNewItemName] = useState("");

  const { data: items = [], isLoading, error } = useItems();
  const createItemMutation = useCreateItem();
  const toggleItemMutation = useToggleItem();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newItemName.trim()) return;

    try {
      await createItemMutation.mutateAsync({
        name: newItemName.trim(),
      });
      setNewItemName("");
    } catch (error) {
      console.error("아이템 생성 실패:", error);
    }
  };

  const handleToggleItem = async (itemId: number) => {
    try {
      await toggleItemMutation.mutateAsync(itemId);
    } catch (error) {
      console.error("아이템 토글 실패:", error);
    }
  };

  const todoItems = items.filter((item) => !item.isCompleted);
  const completedItems = items.filter((item) => item.isCompleted);

  if (isLoading) {
    return (
      <main className="pageContainer">
        <div>로딩 중...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="pageContainer">
        <div>오류가 발생했습니다: {error.message}</div>
      </main>
    );
  }

  return (
    <main className="pageContainer">
      <form className={styles.form} onSubmit={handleSubmit}>
        <TextInput
          placeholder="할 일을 입력해주세요"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          disabled={createItemMutation.isPending}
        />
        <AddItemButton
          disabled={!newItemName.trim() || createItemMutation.isPending}
        />
      </form>

      <div className={styles.div}>
        <section className={styles.section}>
          <Image
            src="/images/tag-todo.png"
            alt="todo list"
            width={291}
            height={108}
            className={styles.listTag}
          />
          {todoItems.length === 0 ? (
            <div className={styles.emptyItem}>
              <Image
                src={"/images/empty-todo.png"}
                alt="빈 할 일 목록"
                width={240}
                height={240}
              />
              <div>
                할 일이 없어요.
                <br />
                TODO를 새롭게 추가해주세요!
              </div>
            </div>
          ) : (
            <ul className={styles.ul}>
              {todoItems.map((item) => (
                <TodoItem
                  key={item.id}
                  item={item}
                  onToggle={() => handleToggleItem(item.id)}
                  isToggling={
                    toggleItemMutation.isPending &&
                    toggleItemMutation.variables === item.id
                  }
                />
              ))}
            </ul>
          )}
        </section>

        <section className={styles.section}>
          <Image
            src="/images/tag-done.png"
            alt="done list"
            width={291}
            height={108}
            className={styles.listTag}
          />
          {completedItems.length === 0 ? (
            <div className={styles.emptyItem}>
              <Image
                src={"/images/empty-done.png"}
                alt="빈 완료 목록"
                width={240}
                height={240}
              />
              <div>
                아직 다 한 일이 없어요.
                <br />
                해야 할 일을 체크해보세요!
              </div>
            </div>
          ) : (
            <ul className={styles.ul}>
              {completedItems.map((item) => (
                <TodoItem
                  key={item.id}
                  item={item}
                  onToggle={() => handleToggleItem(item.id)}
                  isToggling={
                    toggleItemMutation.isPending &&
                    toggleItemMutation.variables === item.id
                  }
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
