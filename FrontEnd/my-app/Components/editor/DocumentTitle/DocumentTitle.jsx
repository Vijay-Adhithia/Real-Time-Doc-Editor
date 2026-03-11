'use client';
import { useRef } from "react";
import styles from "./DocumentTitle.module.css";

export default function DocumentTitle({ title, onChange }) {
  const inputRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("editor-canvas")?.focus();
    }
  };

  return (
    <div className={styles.wrapper}>
      <input
        ref={inputRef}
        className={styles.input}
        type="text"
        value={title}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Untitled Document"
        spellCheck={false}
        aria-label="Document title"
      />
    </div>
  );
}