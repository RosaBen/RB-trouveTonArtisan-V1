import { HiMagnifyingGlass } from "react-icons/hi2";
export default function SearchBar({ inputText, setInputText }) {
  return (
    <div className="search-bar">
      <label>
        <HiMagnifyingGlass />
        <input
          type="text"
          placeholder="Rechercher..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </label>
    </div>
  );
}
