"use client";

import Link from "next/link";
import { useChoices } from "../Choices";
import { findCategory, findRange, minutes, nearby, ranges } from "../exampleData";
import { ExampleNote } from "../parts";
import styles from "../wireframe.module.css";

function Card({ name }) {
  const { role, range: rangeId, update } = useChoices();
  const range = findRange(rangeId);
  const category = findCategory(name);

  if (!category) {
    return (
      <section className={styles.emptyCard}>
        <h2>{name}</h2>
        <p>We don&apos;t have information on this yet, so we can&apos;t say what&apos;s nearby.</p>
      </section>
    );
  }

  const title = name === "Jobs" && role.trim() ? `${role.trim()} jobs` : name;
  const found = nearby(category, range, role);

  if (!found.length) {
    const wider = range.wider && findRange(range.wider);
    return (
      <section className={styles.emptyCard}>
        <h2>{title}</h2>
        <p>None within a {range.label}</p>
        {wider && (
          <button
            type="button"
            className={styles.outline}
            onClick={() => update({ range: wider.id })}
          >
            Look within a {wider.label}
          </button>
        )}
      </section>
    );
  }

  const [one, many] = category.unit ?? ["place", "places"];
  return (
    <Link
      href={category.href ?? "/places"}
      className={styles.card}
      onClick={() => update({ list: name })}
    >
      <h2>
        {title} <span aria-hidden="true">→</span>
      </h2>
      <strong>
        {found.length} {found.length === 1 ? one : many}
      </strong>
      <span>
        Closest is a {minutes(found[0], range)} min {range.walk ? "walk" : "drive"}
      </span>
    </Link>
  );
}

export default function Overview() {
  const { place, picked, range, update } = useChoices();

  return (
    <main className={styles.screen}>
      <div className={styles.addressBar}>
        <span>{place ? place.label : "No address chosen"}</span>
        <Link href="/">{place ? "Change" : "Add one"}</Link>
      </div>
      <h1>What&apos;s near this address</h1>
      <label className={styles.range}>
        How far will you go?
        <select value={range} onChange={(event) => update({ range: event.target.value })}>
          {ranges.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <ExampleNote />
      <div className={styles.cards}>
        {picked.map((name) => (
          <Card key={name} name={name} />
        ))}
        {!picked.length && <p>Nothing chosen yet. Add something that matters to you.</p>}
      </div>
      <Link
        href="/add"
        className={styles.main}
        onClick={() => update({ addFrom: "/overview" })}
      >
        + Add something else
      </Link>
    </main>
  );
}
