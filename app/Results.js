import styles from "./page.module.css";

export default function Results({ feature }) {
  return (
    <section className={styles.results} aria-labelledby="results">
      <h2 id="results">{feature.heading}</h2>
      <p className={styles.example}>These are examples, not real results.</p>
      <ul>
        {feature.results.map((result) => (
          <li key={result.title}>
            <h3>{result.title}</h3>
            <p>{result.line}</p>
            <p className={styles.details}>
              {result.details.map((detail) => (
                <span key={detail}>{detail}</span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
