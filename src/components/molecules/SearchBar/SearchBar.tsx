import { Icon } from "@/components/atoms/Icon";
import { Input } from "@/components/atoms/Input";
import styles from "./SearchBar.module.css";

export type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
};

export function SearchBar({
  value,
  onChange,
  label = "Search products",
  placeholder = "Search products...",
  className = "",
}: SearchBarProps) {
  return (
    <label className={`${styles.searchBar} ${className}`.trim()}>
      <Icon name="search" size={18} />
      <span className="sr-only">{label}</span>
      <Input
        type="search"
        placeholder={placeholder}
        className={styles.inputOverride}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

