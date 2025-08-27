import styles from "../SocialIcons.module.css";

export default function Icon({ children, label, href }) {
  if (!href) return null;
  return (
    <a
      className={styles.link}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      <span className={styles.icon}>{children}</span>
    </a>
  );
}