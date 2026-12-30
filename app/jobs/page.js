"use client";

import Link from "next/link";
import { useState } from "react";
import { useChoices } from "../Choices";
import { findCategory, findRange, nearby } from "../exampleData";
import { BackLink, ExampleNote, Travel } from "../parts";
import styles from "../wireframe.module.css";

export default function Jobs() {
  const { role, range: rangeId, update } = useChoices();
  const [filters, setFilters] = useState([]);
  const range = findRange(rangeId);
  const jobs = nearby(findCategory("Jobs"), range, role).filter((job) =>
    filters.every((filter) => job.style === filter || job.hours === filter),
  );

  const toggle = (filter) =>
    setFilters((on) => (on.includes(filter) ? on.filter((f) => f !== filter) : [...on, filter]));

  return (
    <main className={styles.screen}>
      <BackLink href="/overview">Overview</BackLink>
      <h1>{role.trim() ? `${role.trim()} jobs` : "Jobs"}</h1>
      <p className={styles.soft}>
        {jobs.length} {jobs.length === 1 ? "role" : "roles"} within a {range.label}, closest first
      </p>
      <div className={styles.columns}>
        <div>
          <label className={styles.label} htmlFor="role">
            Role or skill
          </label>
          <input
            id="role"
            className={styles.input}
            type="text"
            placeholder="For example, software engineer"
            value={role}
            onChange={(event) => update({ role: event.target.value })}
          />
          <div className={styles.chips}>
            {["Hybrid", "Part-time"].map((filter) => (
              <button
                key={filter}
                type="button"
                className={styles.chip}
                aria-pressed={filters.includes(filter)}
                onClick={() => toggle(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div>
          <ExampleNote />
          {!jobs.length && <p>No jobs match. Try another role, or turn off a filter.</p>}
          <ul className={styles.list}>
            {jobs.map((job) => (
              <li key={job.id}>
                <Link href="/job" className={styles.row} onClick={() => update({ jobId: job.id })}>
                  <span className={styles.facts}>
                    <strong>{job.role}</strong>
                    <span>{job.company}</span>
                    <small>Checked {job.checked}</small>
                  </span>
                  <Travel item={job} range={range} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
