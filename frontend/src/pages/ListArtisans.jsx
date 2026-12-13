import Cards from "../components/Cards";
export default function ListArtisans({ listcards }) {
  return (
    <main className="list-page">
      <Cards listcards={listcards} />
    </main>
  );
}
