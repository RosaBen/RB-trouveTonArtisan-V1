import Cards from "../components/Cards";
import { threeCrafstmen } from "../assets/data/data";

export default function Home() {
  return (
    <main>
      <h1>Les artisans du mois</h1>
      <Cards homecards={threeCrafstmen} />
    </main>
  );
}
