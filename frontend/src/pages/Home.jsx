import Cards from "../components/Cards";

export default function Home({ homecards }) {
  return (
    <main className="home-page">
      <h1>Les artisans du mois</h1>
      <Cards homecards={homecards} />
    </main>
  );
}
