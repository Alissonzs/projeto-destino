import { Link } from 'react-router-dom';

export default function Header(){
  return (
    <nav>
      <Link to="/">Home</Link> |
      <Link to="/destinos">Destinos</Link> |
      <Link to="/ofertas">Ofertas</Link> |
      <Link to="/contato">Contato</Link>
    </nav>
  );
}