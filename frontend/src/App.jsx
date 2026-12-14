import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Artisan from "./pages/Artisan";
import Four04 from "./pages/Four04.jsx";
import ListArtisans from "./pages/ListArtisans";
import Accessibility from "./pages/Accessibility";
import Cookies from "./pages/Cookies";
import Mentions from "./pages/Mentions";
import RGPD from "./pages/RGPD";
import "./assets/styles/header_footer.css";
import "./assets/styles/cards.css";
import "./assets/styles/form.css";
import "./assets/styles/responsives.css";
import { threeCrafstmen, craftsmenList } from "./assets/data/data.js";
import { useState } from "react";

function App() {
  const [inputText, setInputText] = useState("");
  return (
    <div className="container">
      <header>
        <Header inputText={inputText} setInputText={setInputText} />
      </header>
      <Routes>
        <Route path="/" element={<Home homecards={threeCrafstmen} />} />
        <Route
          path="/artisan"
          element={<Artisan homecards={threeCrafstmen} />}
        />
        <Route
          path="/liste"
          element={
            <ListArtisans
              listcards={craftsmenList}
              inputText={inputText}
              setInputText={setInputText}
            />
          }
        />
        <Route path="/accessibilite" element={<Accessibility />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/mentions" element={<Mentions />} />
        <Route path="/rgpd" element={<RGPD />} />
        <Route path="/404" element={<Four04 />} />
      </Routes>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
