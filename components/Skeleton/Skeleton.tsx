import styles from "./Skeleton.module.css"

export default function Skeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.circle} />
        <div className={styles.lines}>
          <div className={`${styles.bar} ${styles["w-full"]}`} />
          <div className={`${styles.bar} ${styles["w-three-quarters"]}`} />
        </div>
      </div>
      <div className={styles.bottomBars}>
        <div className={`${styles.bar} ${styles["w-full"]}`} />
        <div className={`${styles.bar} ${styles["w-full"]}`} />
        <div className={`${styles.bar} ${styles["w-half"]}`} />
      </div>
    </div>
  )
}
