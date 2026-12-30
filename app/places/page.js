"use client";

import { useChoices } from "../Choices";
import { findCategory, findRange, nearby } from "../exampleData";
import { BackLink, ExampleNote, Travel } from "../parts";
import styles from "../wireframe.module.css";

// One simple list for every category without its own screen, such as bakeries.
export default function Places() {
  const { list, range: rangeId } = useChoices();
  const range = findRange(rangeId);
  const places = nearby(findCategory(list), range);

  return (
    <main className={styles.screen}>
      <BackLink href="/overview">Overview</BackLink>
      <h1>{list}</h1>
      <p className={styles.soft}>
        {places.length} {places.length === 1 ? "place" : "places"} within a {range.label}, closest
        first
      </p>
      <ExampleNote />
      <ul className={styles.list}>
        {places.map((place) => (
          <li key={place.name} className={styles.row}>
            <span className={styles.facts}>
              <strong>{place.name}</strong>
              <span>{place.address}</span>
            </span>
            <Travel item={place} range={range} />
          </li>
        ))}
      </ul>
    </main>
  );
}
