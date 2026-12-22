type Props = { names: string[] };

export function AvatarGroup({ names }: Props) {
  return <div className="avatar-group" aria-label={`Team: ${names.join(", ")}`}>{names.map((name) => <span className="avatar" title={name} key={name}>{name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>)}</div>;
}
