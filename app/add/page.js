"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useChoices } from "../Choices";
import { findCategory, suggestions } from "../exampleData";
import { BackLink } from "../parts";
import styles from "../wireframe.module.css";

export default function AddCategory() {
  const router = useRouter();
  const { options, picked, addFrom, toggle } = useChoices();
  const [text, setText] = useState("");
  const own = options.filter((name) => !findCategory(name));

  function addTyped() {
    const typed = text.trim();
    if (!typed) return;
    const known = [...options, ...suggestions].find(
      (name) => name.toLowerCase() === typed.toLowerCase(),
    );
    const name = known ?? typed[0].toUpperCase() + typed.slice(1);
    if (!picked.includes(name)) toggle(name);
    setText("");
  }

  function done(event) {
    event.preventDefault();
    addTyped();
    router.push(addFrom);
  }

  return (
    <main className={styles.screen}>
      <BackLink href={addFrom}>Back</BackLink>
      <h1>What else do you need nearby?</h1>
      <form className={`${styles.form} ${styles.addForm}`} onSubmit={done}>
        <label className={styles.label} htmlFor="category">
          Type anything
        </label>
        <input
          id="category"
          className={styles.input}
          type="text"
          placeholder="For example, pediatrician"
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <h2 className={styles.label}>Suggestions</h2>
        <div className={styles.suggestions}>
          {[...own, ...suggestions].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={picked.includes(name)}
              onClick={() => toggle(name)}
            >
              <span>{name}</span>
              <span className={styles.badge}>{picked.includes(name) ? "Added" : "Add"}</span>
            </button>
          ))}
        </div>
        <button type="submit" className={styles.main}>
          Done
        </button>
      </form>
    </main>
  );
}
