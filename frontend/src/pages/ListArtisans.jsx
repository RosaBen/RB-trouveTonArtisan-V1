import Cards from "../components/Cards";
import SearchBar from "../components/SearchBar";
import { CiFilter } from "react-icons/ci";
import { pagesHeader } from "../assets/data/data.js";

export default function ListArtisans({
  listcards = [],
  inputText,
  setInputText,
}) {
  const specialites = pagesHeader.map((option) => (
    <option key={option.title} value={option.title}>
      {option.title}
    </option>
  ));
  return (
    <main className="list-page">
      <SearchBar inputText={inputText} setInputText={setInputText} />
      <div className="filter-container">
        <CiFilter className="icon" />
        <select name="filter" id="filter">
          <option value="" disabled hidden>
            Filtrer par spécialité
          </option>
          {specialites}
        </select>
      </div>
      <div className="card-list">
        <Cards listcards={listcards} />
      </div>
    </main>
  );
}
