import styles from "./AvatarGroup.module.css";

export type AvatarGroupProps = {
  names: string[];
};

export function AvatarGroup({ names }: AvatarGroupProps) {
  return (
    <div className={styles.avatarGroup} aria-label={`Team: ${names.join(", ")}`}>
      {names.map((name) => (
        <span className={styles.avatar} title={name} key={name}>
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)}
        </span>
      ))}
    </div>
  );
}

