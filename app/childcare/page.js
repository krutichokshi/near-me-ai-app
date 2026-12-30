"use client";

import { useChoices } from "../Choices";
import { findCategory, findRange, nearby } from "../exampleData";
import { BackLink, ExampleNote, LaterButton, Travel } from "../parts";
import styles from "../wireframe.module.css";

const ages = [
  { id: "any", label: "Any age" },
  { id: "infant", label: "Infant, under 1", takes: "infants" },
  { id: "toddler", label: "Toddler, 1 to 2", takes: "toddlers" },
  { id: "preschool", label: "Preschool, 3 to 5", takes: "preschoolers" },
];

function takes(place) {
  const names = ages.filter(({ id }) => place.ages.includes(id)).map((age) => age.takes);
  return `Takes ${names.join(", ").replace(/, ([^,]*)$/, " and $1")}`;
}

export default function Childcare() {
  const { age, range: rangeId, update } = useChoices();
  const range = findRange(rangeId);
  const places = nearby(findCategory("Childcare"), range).filter(
    (place) => age === "any" || place.ages.includes(age),
  );

  return (
    <main className={styles.screen}>
      <BackLink href="/overview">Overview</BackLink>
      <h1>Childcare</h1>
      <p className={styles.soft}>
        {places.length} {places.length === 1 ? "place" : "places"} within a {range.label}, closest
        first
      </p>
      <div className={styles.columns}>
        <div>
          <label className={styles.label} htmlFor="age">
            Child&apos;s age
          </label>
          <select
            id="age"
            className={styles.input}
            value={age}
            onChange={(event) => update({ age: event.target.value })}
          >
            {ages.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <ExampleNote />
          {!places.length && <p>No places match. Try another age, or go further.</p>}
          <ul className={styles.list}>
            {places.map((place) => (
              <li key={place.name}>
                <div className={styles.row}>
                  <span className={styles.facts}>
                    <strong>{place.name}</strong>
                    <span>{takes(place)}</span>
                    <small>Openings: call to confirm</small>
                  </span>
                  <Travel item={place} range={range} />
                </div>
                <div className={styles.actions}>
                  <LaterButton note="With real places, this calls them.">Call</LaterButton>
                  <LaterButton note="With real places, this opens their site.">Website</LaterButton>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
