import { HiMagnifyingGlass } from "react-icons/hi2";
export default function SearchBar() {
  return (
    <div className="search-bar">
      <label>
        <HiMagnifyingGlass />
        <input type="text" placeholder="Rechercher..." />
      </label>
    </div>
  );
}
