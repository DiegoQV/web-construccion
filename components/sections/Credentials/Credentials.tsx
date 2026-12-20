import { credentialsContent } from "@/data/credentials";
import styles from "./Credentials.module.css";

const drawings = [
  "M8 39h40M12 39V21l17-9 15 8v19M29 12v27M16 37V24l8-4v17M35 37V21l5 3v13M7 17 29 5l19 10M7 45h41M11 42v6m33-6v6",
  "M6 20 25 9l19 10-19 11L6 20ZM6 27l19 11 19-11M6 35l19 11 19-11M25 4v10m0 12v8m0 8v8",
  "M5 45h40V5L5 45ZM18 40h21V19L18 40ZM13 38l-3-3m9-3-3-3m9-3-3-3m9-3-3-3m9-3-3-3M5 26 25 6M4 20l6 6M20 4l7 7",
];

export function Credentials() {
  return (
    <section className={`evening ${styles.band}`} aria-label="Experiencia y proceso">
      <dl className="wrap">
        {credentialsContent.stats.map(({ value, label },i) => <div key={label}>
          <dt>
            <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
              <path d={drawings[i]}/>
            </svg>
            {value}
          </dt>
          <dd>{label}</dd>
        </div>)}
      </dl>
    </section>
  );
}
