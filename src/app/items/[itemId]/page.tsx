import { itemsApi } from "@/lib/api";
import ItemEditor from "./_ItemEditor";
import styles from "./page.module.css";

export default async function ItemDetail({
  params,
}: {
  params: Promise<{ itemId: string }>;
}) {
  const { itemId } = await params;
  const item = await itemsApi.getItem(parseInt(itemId));

  return (
    <main className={`pageContainer ${styles.container}`}>
      <ItemEditor item={item} />
    </main>
  );
}
