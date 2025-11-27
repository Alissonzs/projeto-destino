import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Destinos from './pages/Destinos.jsx';
import Ofertas from './pages/Ofertas.jsx';
import Contato from './pages/Contato.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinos" element={<Destinos />} />
        <Route path="/ofertas" element={<Ofertas />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
      <Footer />
    </>
  );
}