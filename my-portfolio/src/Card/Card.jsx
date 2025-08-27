import styles from "./Card.module.css";

export default function Card({ img, title, desc, tags = [] }) {
  return (
    <div className={styles.card}>
      <div className={styles.thumb}>
        <img className={styles.img} src={img} alt={title} />
      </div>
      <div className={styles.meta}>
        <p className={styles.cardTitle}>{title}</p>
        {desc && <p className={styles.desc}>{desc}</p>}
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((t) => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
