"use client";
import clsx from "clsx";
import Image from "next/image";
import DeleteItemButton from "@/features/items/components/DeleteItemButton";
import EditImageButton from "@/features/items/components/EditImageButton";
import UpdateItemButton from "@/features/items/components/UpdateItemButton";
import UploadImageButton from "@/features/items/components/UploadImageButton";
import CheckboxCheckedIcon from "@/shared/icons/CheckboxCheckedIcon";
import CheckboxUncheckedIcon from "@/shared/icons/CheckboxUncheckedIcon";
import ImageIcon from "@/shared/icons/ImageIcon";
import styles from "./page.module.css";

export default async function ItemDetail({
  params,
}: {
  params: Promise<{ itemId: string }>;
}) {
  const { itemId } = await params;
  const name = "hello";
  const isCompleted = true;
  const image = null;
  return (
    <main className={`pageContainer ${styles.container}`}>
      <div className={clsx(styles.title, isCompleted && styles.completed)}>
        {isCompleted ? (
          <CheckboxCheckedIcon size={32} />
        ) : (
          <CheckboxUncheckedIcon size={32} />
        )}
        <h1>{name}</h1>
      </div>
      <div className={styles.editor}>
        <div
          className={styles.imagePreview}
          style={{
            backgroundImage: image ? `url(${image})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {image || <ImageIcon />}
          {image ? (
            <EditImageButton className={styles.floatingButton} />
          ) : (
            <UploadImageButton className={styles.floatingButton} />
          )}
        </div>
        <div className={styles.memo}>
          <span>Memo</span>
          <div>
            <textarea
              defaultValue="hello"
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = "auto";
                target.style.height = `${target.scrollHeight}px`;
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.buttonContainer}>
        <UpdateItemButton />
        <DeleteItemButton />
      </div>
    </main>
  );
}
