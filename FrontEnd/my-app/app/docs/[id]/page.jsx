'use client';

import { useState, useEffect, useRef, use } from "react";
import Navbar from "@/Components/editor/Navbar/Navbar";
import DocumentTitle from "@/Components/editor/DocumentTitle/DocumentTitle";
import EditorCanvas from "@/Components/editor/EditorCanves/EditorCanves";
import styles from "./page.module.css";

export default function EditorPage({ params }) {
  const { id } = use(params);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSaved, setIsSaved] = useState(true);
  const [wordCount, setWordCount] = useState(0);
  const saveTimerRef = useRef(null);

  // Auto-save simulation
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setIsSaved(false);

    saveTimerRef.current = setTimeout(() => {
      // TODO: replace with real API call
      // await fetch(`/api/docs/${id}`, { method: 'PATCH', body: JSON.stringify({ title, content }) })
      setIsSaved(true);
    }, 1200);

    return () => clearTimeout(saveTimerRef.current);
  }, [title, content]);

  // Word count
  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    setWordCount(content.trim() === "" ? 0 : words);
  }, [content]);

  return (
    <div className={styles.root}>
      <Navbar docId={id} isSaved={isSaved} wordCount={wordCount} />
      <DocumentTitle title={title} onChange={setTitle} />
      <EditorCanvas content={content} onChange={setContent} />
    </div>
  );
}