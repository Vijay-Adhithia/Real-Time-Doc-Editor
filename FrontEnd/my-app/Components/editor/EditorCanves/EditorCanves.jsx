'use client';
import styles from "./EditorCanves.module.css";

export default function EditorCanvas({ content, onChange }) {
  return (
    <main className={styles.wrapper}>
      <div className={styles.page}>
        <textarea
          id="editor-canvas"
          className={styles.textarea}
          value={content}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Start writing..."
          spellCheck={true}
          aria-label="Document editor"
          autoFocus
        />
      </div>
    </main>
  );
}