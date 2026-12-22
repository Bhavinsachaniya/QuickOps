import { Icon } from "@/components/atoms/Icon";
import { Input } from "@/components/atoms/Input";

type Props = { value: string; onChange: (value: string) => void };

export function SearchBar({ value, onChange }: Props) {
  return (
    <label className="search-bar">
      <Icon name="search" size={18} />
      <span className="sr-only">Search products</span>
      <Input
        type="search"
        placeholder="Search products..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
