import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Artisan from "./pages/Artisan";
import ListArtisans from "./pages/ListArtisans";
import Accessibility from "./pages/Accessibility";
import Cookies from "./pages/Cookies";
import Mentions from "./pages/Mentions";
import RGPD from "./pages/RGPD";
import "./assets/styles/header_footer.css";
import "./assets/styles/cards.css";
import "./assets/styles/form.css";
import { threeCrafstmen, craftsmenList } from "./assets/data/data.js";

function App() {
  return (
    <div className="container">
      <header>
        <Header />
      </header>
      <Routes>
        <Route path="/" element={<Home homecards={threeCrafstmen} />} />
        <Route
          path="/artisan"
          element={<Artisan homecards={threeCrafstmen} />}
        />
        <Route
          path="/liste"
          element={<ListArtisans listcards={craftsmenList} />}
        />
        <Route path="/accessibilite" element={<Accessibility />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/mentions" element={<Mentions />} />
        <Route path="/rgpd" element={<RGPD />} />
      </Routes>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
