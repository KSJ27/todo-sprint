import { getImageProps } from "next/image";
import Link from "next/link";
import { paths } from "@/lib/paths";
import styles from "./AppHeader.module.css";

export default function AppHeader() {
  return (
    <header className={styles.appHeader}>
      <div className={styles.headerContent}>
        <Link href={paths.home}>
          <LogoImage />
        </Link>
      </div>
    </header>
  );
}

function LogoImage() {
  const common = { alt: "logo" };

  const {
    props: { srcSet: tablet },
  } = getImageProps({
    ...common,
    width: 453,
    height: 120,
    src: "/images/logo-lg.png",
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    width: 213,
    height: 120,
    src: "/images/logo-sm.png",
  });

  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={tablet} />
      <source srcSet={mobile} />
      <img {...rest} alt="logo" className={styles.logo} />
    </picture>
  );
}
