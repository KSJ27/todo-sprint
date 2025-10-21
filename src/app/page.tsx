import styles from "./page.module.css";

export default function Home() {
  return (
    <main className="pageContainer">
      <div className={styles.bold}>hello world 안녕</div>
      <div className={styles.med}>hello world 안녕</div>
    </main>
  );
}
