import styles from "./AvatarGroup.module.css";

export type AvatarGroupProps = {
  names: string[];
};

export function AvatarGroup({ names }: AvatarGroupProps) {
  return (
    <ul className={styles.avatarGroup} role="list" aria-label="Team">
      {names.map((name) => {
        const initials = name
          .split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2);

        return (
          <li className={styles.avatar} title={name} key={name}>
            <span className="sr-only">{name}</span>
            <span aria-hidden="true">{initials}</span>
          </li>
        );
      })}
    </ul>
  );
}

