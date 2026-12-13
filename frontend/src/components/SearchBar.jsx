import { HiMagnifyingGlass } from "react-icons/hi2";
export default function SearchBar({ inputText, setInputText }) {
  return (
    <div className="search-bar">
      <label htmlFor="search">
        <HiMagnifyingGlass className="search-icon" />
      </label>
      <input
        type="text"
        placeholder="Rechercher..."
        value={inputText}
        name="search"
        id="search"
        onChange={(e) => setInputText(e.target.value)}
      />
    </div>
  );
}
