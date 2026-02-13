import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Conciergerie from "./pages/Conciergerie";
import GestionLocative from "./pages/GestionLocative";
import SousLocationPro from "./pages/SousLocationPro";
import Travaux from "./pages/Travaux";
import Contact from "./pages/Contact";
import DemandeDevis from "./pages/DemandeDevis";
import MentionsLegales from "./pages/MentionsLegales";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/conciergerie" element={<Conciergerie />} />
        <Route path="/gestion-locative" element={<GestionLocative />} />
        <Route path="/sous-location-pro" element={<SousLocationPro />} />
        <Route path="/accompagnement-travaux" element={<Travaux />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demande-devis" element={<DemandeDevis />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
