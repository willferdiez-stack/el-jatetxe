import './Header.css';
import { Link } from 'react-router';

function Header() {
    return (
        <header className="header">
            <h1>EL JATETXE</h1>

            <nav>
                <Link to="/">Inicio</Link>
                <Link to="/recetas">Recetas</Link>
                <Link to="/favoritos">Favoritos</Link>
            </nav>
        </header>
    );
}

export default Header;