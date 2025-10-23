"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import DeleteItemButton from "@/features/items/components/DeleteItemButton";
import EditImageInput from "@/features/items/components/EditImageInput";
import UpdateItemButton from "@/features/items/components/UpdateItemButton";
import UploadImageInput from "@/features/items/components/UploadImageInput";
import { type Item, imagesApi, itemsApi } from "@/lib/api";
import { paths } from "@/lib/paths";
import { itemKeys } from "@/shared/hooks/useItems";
import CheckboxCheckedIcon from "@/shared/icons/CheckboxCheckedIcon";
import CheckboxUncheckedIcon from "@/shared/icons/CheckboxUncheckedIcon";
import ImageIcon from "@/shared/icons/ImageIcon";
import styles from "./page.module.css";

interface ItemEditorProps {
  item: Item;
}

export default function ItemEditor({ item }: ItemEditorProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [name, setName] = useState(item.name);
  const [isCompleted, setIsCompleted] = useState(item.isCompleted);
  const [memo, setMemo] = useState(item.memo);
  const [previewImage, setPreviewImage] = useState<string | null>(
    item.imageUrl
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      let imageUrl: string | undefined;

      if (selectedFile) {
        const uploadResponse = await imagesApi.uploadImage(selectedFile);
        imageUrl = uploadResponse.url;
      }

      const updatedItem = await itemsApi.updateItem(item.id, {
        name,
        memo,
        imageUrl,
        isCompleted,
      });

      queryClient.setQueryData(
        itemKeys.list(),
        (oldItems: Item[] | undefined) => {
          if (!oldItems) return oldItems;
          return oldItems.map((oldItem) =>
            oldItem.id === item.id ? updatedItem : oldItem
          );
        }
      );

      queryClient.setQueryData(itemKeys.detail(item.id), updatedItem);

      router.push(paths.home);
    } catch (error) {
      console.error("아이템 업데이트 실패:", error);
      alert("아이템 업데이트에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (isLoading) return;

    const confirmed = confirm("정말로 이 아이템을 삭제하시겠습니까?");
    if (!confirmed) return;

    setIsLoading(true);
    try {
      await itemsApi.deleteItem(item.id);

      queryClient.setQueryData(
        itemKeys.list(),
        (oldItems: Item[] | undefined) => {
          if (!oldItems) return oldItems;
          return oldItems.filter((oldItem) => oldItem.id !== item.id);
        }
      );

      queryClient.removeQueries({ queryKey: itemKeys.detail(item.id) });

      router.push(paths.home);
    } catch (error) {
      console.error("아이템 삭제 실패:", error);
      alert("아이템 삭제에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <div className={`${styles.title} ${isCompleted ? styles.completed : ""}`}>
        <button
          type="button"
          onClick={() => setIsCompleted(!isCompleted)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {isCompleted ? (
            <CheckboxCheckedIcon size={32} />
          ) : (
            <CheckboxUncheckedIcon size={32} />
          )}
        </button>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className={styles.editor}>
        <div
          className={styles.imagePreview}
          style={{
            backgroundImage: previewImage ? `url(${previewImage})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {!previewImage && <ImageIcon />}
          {previewImage ? (
            <EditImageInput
              className={styles.floatingButton}
              onImageSelect={handleImageSelect}
            />
          ) : (
            <UploadImageInput
              className={styles.floatingButton}
              onImageSelect={handleImageSelect}
            />
          )}
        </div>
        <div className={styles.memo}>
          <span>Memo</span>
          <label htmlFor="memo-textarea">
            <textarea
              id="memo-textarea"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = "auto";
                target.style.height = `${target.scrollHeight}px`;
              }}
            />
          </label>
        </div>
      </div>

      <div className={styles.buttonContainer}>
        <UpdateItemButton onClick={handleUpdate} disabled={isLoading} />
        <DeleteItemButton onClick={handleDelete} disabled={isLoading} />
      </div>
    </>
  );
}
