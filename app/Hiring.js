import { placeholderJobs } from "./placeholderJobs";
import styles from "./page.module.css";

export default function Hiring() {
  return (
    <section className={styles.hiring} aria-labelledby="hiring">
      <h2 id="hiring">Hiring near you</h2>
      <p className={styles.example}>These are example jobs, not real openings.</p>
      <ul className={styles.jobs}>
        {placeholderJobs.map((job) => (
          <li key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.employer}</p>
            <p className={styles.details}>
              <span>{job.hours}</span>
              <span>{job.posted}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
