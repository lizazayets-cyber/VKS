import { IconSearch } from '../Icons/Icons';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ placeholder = 'Search by Policy', value, onChange }: SearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <span className={styles.icon}>
        <IconSearch />
      </span>
      <input
        className={styles.input}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className={styles.shortcut}>/</span>
    </div>
  );
}
