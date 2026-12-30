"use client";

import { useEffect, useRef } from "react";
import { placeholderJobs } from "./placeholderJobs";
import styles from "./page.module.css";

export default function Hiring({ place, onBack }) {
  const heading = useRef(null);

  // Start at the top, and tell screen readers that the page changed.
  useEffect(() => {
    heading.current.focus({ preventScroll: true });
    window.scrollTo?.(0, 0);
  }, []);

  return (
    <main className={styles.page}>
      <div className={styles.explorePage}>
        <button type="button" className={styles.back} onClick={onBack}>
          Back
        </button>
        <div className={styles.heading}>
          <h1 ref={heading} tabIndex={-1}>
            Hiring near you
          </h1>
          <p>{[place.name, place.region].filter(Boolean).join(", ")}</p>
        </div>

        <p className={styles.example}>These are example jobs, not real openings.</p>

        <ul className={styles.jobs}>
          {placeholderJobs.map((job) => (
            <li key={job.id}>
              <h2>{job.title}</h2>
              <p>{job.employer}</p>
              <p className={styles.details}>
                <span>{job.hours}</span>
                <span>{job.posted}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
