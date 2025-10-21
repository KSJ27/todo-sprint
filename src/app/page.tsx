import AddButton from "@/features/home/components/AddButton";
import TextInput from "@/shared/ui/input/TextInput";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className="pageContainer">
      <form className={styles.form}>
        <TextInput placeholder="할 일을 입력해주세요" />
        <AddButton />
      </form>
    </main>
  );
}
