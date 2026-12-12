import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Artisan from "./pages/Artisan";
import ListArtisans from "./pages/ListArtisans";

function App() {
  return (
    <div className="container">
      <header>
        <Header />
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artisan" element={<Artisan />} />
        <Route path="/liste" element={<ListArtisans />} />
      </Routes>
    </div>
  );
}

export default App;
