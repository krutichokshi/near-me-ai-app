"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { findNeighbourhood, searchAddress } from "./lookup";
import { features, findFeature } from "./features";
import Results from "./Results";
import styles from "./page.module.css";

const ASKING = "Finding your neighbourhood. If your browser asks, allow your location.";
const DENIED = "Your location is turned off for this site. Search for an address instead.";
const NOT_FOUND = "We couldn't find your location. Search for an address instead.";
const LOOKUP_FAILED = "The address lookup isn't answering. Try again in a moment.";

function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Location isn't available"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 10000,
      maximumAge: 60000,
    });
  });
}

export default function Landing() {
  const [place, setPlace] = useState(null);
  const [message, setMessage] = useState(ASKING);
  const [choices, setChoices] = useState([]);
  const [feature, setFeature] = useState(features[0]);
  const [what, setWhat] = useState("");
  const [text, setText] = useState("");
  // Counts requests, so a slow answer never replaces a newer one.
  const latest = useRef(0);

  const locate = useCallback(async () => {
    const request = ++latest.current;
    const show = (nextPlace, nextMessage) => {
      if (request !== latest.current) return;
      if (nextPlace) setPlace(nextPlace);
      setMessage(nextMessage);
    };

    let coords;
    try {
      ({ coords } = await getPosition());
    } catch (error) {
      show(null, error.code === 1 ? DENIED : NOT_FOUND);
      return;
    }
    if (request !== latest.current) return;
    try {
      show(await findNeighbourhood(coords.latitude, coords.longitude), "");
    } catch {
      show(null, LOOKUP_FAILED);
    }
  }, []);

  // Ask for the location as soon as the page opens.
  useEffect(() => {
    locate();
  }, [locate]);

  function choose(nextPlace) {
    setPlace(nextPlace);
    setChoices([]);
    setMessage("");
    setText("");
  }

  async function search(event) {
    event.preventDefault();
    const query = text.trim();
    setChoices([]);

    if (what.trim()) {
      const match = findFeature(what);
      if (!match) {
        latest.current++;
        const names = features.map(({ name }) => name.toLowerCase()).join(", ");
        setMessage(`We can't search for that yet. For now you can look for: ${names}.`);
        return;
      }
      setFeature(match);
      setWhat("");
      // Only the "what" changed, so stay in the area already on screen.
      if (!query && place) {
        latest.current++;
        setMessage("");
        return;
      }
    }

    // No address typed: use the current location.
    if (!query) {
      setMessage(ASKING);
      locate();
      return;
    }
    const request = ++latest.current;
    setMessage("Searching…");
    try {
      const found = await searchAddress(query);
      if (request !== latest.current) return;
      if (found.length === 1) {
        choose(found[0]);
      } else {
        setChoices(found);
        setMessage(
          found.length
            ? "Which one did you mean?"
            : `Nothing found for "${query}" in Canada. Try adding the city.`,
        );
      }
    } catch {
      if (request === latest.current) setMessage(LOOKUP_FAILED);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.heading} aria-live="polite">
          <h1>{place ? place.name : "Where are you?"}</h1>
          {place?.region && <p>{place.region}</p>}
        </div>

        <form className={styles.search} role="search" onSubmit={search}>
          <input
            type="search"
            aria-label="What are you looking for?"
            placeholder="What are you looking for?"
            autoComplete="off"
            enterKeyHint="search"
            value={what}
            onChange={(event) => setWhat(event.target.value)}
          />
          <input
            type="search"
            aria-label="Address or area"
            placeholder="Address or area"
            autoComplete="street-address"
            enterKeyHint="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <button type="submit">Search near me</button>
        </form>

        <p className={styles.message} role="status">
          {message || "Type an address or area to look somewhere else."}
        </p>

        {choices.length > 0 && (
          <ul className={styles.choices}>
            {choices.map((choice) => (
              <li key={choice.label}>
                <button type="button" onClick={() => choose(choice)}>
                  {choice.label}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.features} role="group" aria-label="What to show">
          {features.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === feature.id}
              onClick={() => setFeature(option)}
            >
              {option.name}
            </button>
          ))}
        </div>

        {place && <Results feature={feature} />}
      </div>

      <footer className={styles.credit}>
        Addresses from{" "}
        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </footer>
    </main>
  );
}
