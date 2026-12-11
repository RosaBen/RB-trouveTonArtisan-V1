import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Artisan from "./pages/Artisan";
import ListArtisans from "./pages/ListArtisans";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/artisan" element={<Artisan />} />
      <Route path="/liste" element={<ListArtisans />} />
    </Routes>
  );
}

export default App;
