import { Icon } from "@/components/atoms/Icon";
import { Input } from "@/components/atoms/Input";
import styles from "./SearchBar.module.css";

export type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className={styles.searchBar}>
      <Icon name="search" size={18} />
      <span className="sr-only">Search products</span>
      <Input
        type="search"
        placeholder="Search products..."
        className={styles.inputOverride}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

