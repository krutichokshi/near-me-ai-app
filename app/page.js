"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useChoices } from "./Choices";
import { findNeighbourhood, searchAddress } from "./lookup";
import styles from "./wireframe.module.css";

const LOOKUP_FAILED = "The address lookup isn't answering. Try again in a moment.";

function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Location isn't available"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
  });
}

export default function Home() {
  const router = useRouter();
  const { text, place, options, picked, update, toggle } = useChoices();
  const [message, setMessage] = useState("");
  const [matches, setMatches] = useState([]);
  // Counts requests, so a slow answer never replaces a newer one.
  const latest = useRef(0);

  function typeAddress(event) {
    latest.current++;
    setMessage("");
    setMatches([]);
    update({ text: event.target.value, place: null });
  }

  async function useLocation() {
    const request = ++latest.current;
    setMatches([]);
    setMessage("Finding your location…");
    let coords;
    try {
      ({ coords } = await getPosition());
    } catch {
      if (request === latest.current) {
        setMessage("We couldn't get your location. You can type an address instead.");
      }
      return;
    }
    try {
      const found = await findNeighbourhood(coords.latitude, coords.longitude);
      if (request !== latest.current) return;
      const label = [found.name, found.region].filter(Boolean).join(", ");
      update({ text: label, place: { ...found, label } });
      setMessage("");
    } catch {
      if (request === latest.current) setMessage(LOOKUP_FAILED);
    }
  }

  function open(nextPlace) {
    update({ text: nextPlace.label, place: nextPlace });
    router.push("/overview");
  }

  async function show(event) {
    event.preventDefault();
    if (!text.trim()) return setMessage("Enter an address first.");
    if (!picked.length) return setMessage("Pick at least one thing that matters to you.");
    if (place) return open(place);

    const request = ++latest.current;
    setMatches([]);
    setMessage("Looking up the address…");
    try {
      const found = await searchAddress(text.trim());
      if (request !== latest.current) return;
      if (found.length === 1) return open(found[0]);
      setMatches(found);
      setMessage(
        found.length
          ? "Which one did you mean?"
          : "We couldn't find that address in Canada. Check the spelling, or add the city.",
      );
    } catch {
      if (request === latest.current) setMessage(LOOKUP_FAILED);
    }
  }

  return (
    <main className={styles.screen}>
      <p className={styles.logo}>[Your logo]</p>
      <h1 className={styles.hero}>See if life works from this address</h1>
      <p className={styles.soft}>
        Find out how far jobs, childcare and everything else you need would be.
      </p>

      <form className={styles.form} onSubmit={show}>
        <div className={styles.homeColumns}>
          <div>
            <label className={styles.label} htmlFor="address">
              Home address
            </label>
            <input
              id="address"
              className={styles.input}
              type="text"
              placeholder="Street, city or postal code"
              autoComplete="street-address"
              value={text}
              onChange={typeAddress}
            />
            <button type="button" className={styles.textButton} onClick={useLocation}>
              Use my current location
            </button>
            <p role="status" className={styles.message}>
              {message}
            </p>
            {matches.length > 0 && (
              <ul className={styles.matches}>
                {matches.map((match) => (
                  <li key={match.label}>
                    <button type="button" onClick={() => open(match)}>
                      {match.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2 className={styles.label}>What matters to you?</h2>
            <div className={styles.chips}>
              {options.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={styles.chip}
                  aria-pressed={picked.includes(name)}
                  onClick={() => toggle(name)}
                >
                  {name}
                </button>
              ))}
              <Link href="/add" className={styles.addChip} onClick={() => update({ addFrom: "/" })}>
                + Add your own
              </Link>
            </div>
          </div>
        </div>
        <button type="submit" className={styles.main}>
          Show what&apos;s nearby
        </button>
      </form>
    </main>
  );
}
