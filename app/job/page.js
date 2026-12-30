"use client";

import { useChoices } from "../Choices";
import { findCategory, findRange, minutes } from "../exampleData";
import { BackLink, ExampleNote, LaterButton } from "../parts";
import styles from "../wireframe.module.css";

export default function JobDetail() {
  const { jobId, range: rangeId } = useChoices();
  const range = findRange(rangeId);
  const job = findCategory("Jobs").items.find(({ id }) => id === jobId);

  return (
    <main className={styles.screen}>
      <BackLink href="/jobs">Jobs</BackLink>
      <h1>{job.role}</h1>
      <p className={styles.company}>{job.company}</p>
      <ExampleNote />
      <div className={styles.jobBody}>
        <section className={styles.trip}>
          <span>From your address</span>
          <strong>
            {minutes(job, range)} min {range.walk ? "walk" : "drive"}
          </strong>
          <span>{job.km.toFixed(1)} km, [Office address]</span>
          <LaterButton note="With real jobs, this opens your maps app.">Get directions</LaterButton>
        </section>
        <div className={styles.jobFacts}>
          <dl className={styles.keyFacts}>
            <div>
              <dt>Work style</dt>
              <dd>{job.style}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{job.hours}</dd>
            </div>
            <div>
              <dt>Pay</dt>
              <dd>Not listed</dd>
            </div>
          </dl>
          <h2 className={styles.label}>About the role</h2>
          <p className={styles.soft}>[Two or three lines from the job post]</p>
        </div>
        <div className={styles.apply}>
          <p className={styles.checked}>Still open when we checked {job.checked}</p>
          <LaterButton className={styles.main} note="With real jobs, this opens the job ad.">
            View on company site
          </LaterButton>
        </div>
      </div>
    </main>
  );
}
