'use client';
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar({ docId, isSaved, wordCount }) {
  return (
    <nav className={styles.nav}>

      <div className={styles.left}>
        <Link href="/" className={styles.logo}>
          <img src="/file-icon.svg" alt="" className={styles.icon} />
          Collab
        </Link>
        <span className={styles.separator}>/</span>
        <span className={styles.docId}>doc-{docId}</span>
      </div>

      <div className={styles.center}>
        <span className={`${styles.saveStatus} ${isSaved ? styles.saved : styles.saving}`}>
          {isSaved ? "✓ Saved" : "Saving..."}
        </span>
      </div>

      <div className={styles.right}>
        <span className={styles.wordCount}>{wordCount} words</span>
        <div className={styles.avatars}>
          <div className={`${styles.avatar} ${styles.avatarBlue}`}>Y</div>
          <div className={`${styles.avatar} ${styles.avatarGreen}`}>P</div>
        </div>
        <button type="button" className={styles.shareBtn}>Share</button>
      </div>

    </nav>
  );
}