import styles from "./SocialIcons.module.css";
import Icon from "./Icon/Icon";

export default function SocialIcons({
  className = "",
  size = 18,
  links = {
    linkedin: "",
    github: "",
    instagram: "",
  },
}) {
  return (
    <div className={[styles.social, className].filter(Boolean).join(" ")}>
      {/* LinkedIn */}
      <Icon href={links.linkedin} label="LinkedIn">
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM14.5 9c-2.2 0-3.5 1.2-3.5 2.7V21h4v-6.6c0-.9.7-1.6 1.7-1.6s1.8.7 1.8 1.6V21h4v-7.2C22.5 10.8 20.8 9 18.4 9c-1.3 0-2.4.5-3.1 1.3-.1-.7-.8-1.3-1.8-1.3z"/>
        </svg>
      </Icon>

      {/* GitHub */}
      <Icon href={links.github} label="GitHub">
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
          <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.39-3.9-1.39-.53-1.36-1.3-1.72-1.3-1.72-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.74 1.27 3.41.97.11-.77.41-1.27.74-1.56-2.57-.29-5.28-1.28-5.28-5.72 0-1.27.46-2.31 1.2-3.12-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.21 1.19a11.1 11.1 0 0 1 5.85 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.59.24 2.76.12 3.05.75.81 1.2 1.85 1.2 3.12 0 4.45-2.71 5.43-5.29 5.71.42.36.8 1.07.8 2.16v3.2c0 .31.2.68.8.56A11.5 11.5 0 0 0 12 .5z"/>
        </svg>
      </Icon>

      {/* Instagram */}
      <Icon href={links.instagram} label="Instagram">
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
          <path d="M7 2h10c2.757 0 5 2.243 5 5v10c0 2.757-2.243 5-5 5H7c-2.757 0-5-2.243-5-5V7c0-2.757 2.243-5 5-5zm0 2c-1.654 0-3 1.346-3 3v10c0 1.654 1.346 3 3 3h10c1.654 0 3-1.346 3-3V7c0-1.654-1.346-3-3-3H7zm5 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/>
        </svg>
      </Icon>
    </div>
  );
}