import styles from "./DesktopIcon.module.css";

// Columns in the sprite sheet, shared by both icon sizes.
const columns = {
  projects: 0,
  clients: 1,
  competitions: 2,
  about: 3,
  skills: 4,
  contact: 5,
  github: 6,
  start: 7,
};

export type DesktopIconName = keyof typeof columns;

export function DesktopIcon({ name }: { name: DesktopIconName }) {
  return (
    <svg className={styles.icon} width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <image href="/images/desktop-icons.png" x={-64 * columns[name]} width="512" height="104" />
    </svg>
  );
}
