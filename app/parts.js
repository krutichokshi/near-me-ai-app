"use client";

import Link from "next/link";
import { useState } from "react";
import { EXAMPLE_NOTE, minutes } from "./exampleData";
import styles from "./wireframe.module.css";

export function BackLink({ href, children }) {
  return (
    <Link href={href} className={styles.back}>
      <span aria-hidden="true">← </span>
      {children}
    </Link>
  );
}

export function ExampleNote() {
  return <p className={styles.example}>{EXAMPLE_NOTE}</p>;
}

export function Travel({ item, range }) {
  return (
    <span className={styles.travel}>
      <strong>{minutes(item, range)} min</strong>
      <small>{item.km.toFixed(1)} km</small>
    </span>
  );
}

// A button for something that needs real data, such as calling a daycare.
export function LaterButton({ children, note, className = styles.textButton }) {
  const [tapped, setTapped] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setTapped(true)}>
        {children}
      </button>
      {tapped && (
        <span role="status" className={styles.later}>
          {note}
        </span>
      )}
    </>
  );
}
