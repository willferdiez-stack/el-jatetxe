import './Header.css';
import { NavLink } from 'react-router';

function Header() {
    return (
        <header className="header">
            <h1>EL JATETXE</h1>

            <nav>
                <NavLink to="/" end>Inicio</NavLink>
                <NavLink to="/recetas">Recetas</NavLink>
                <NavLink to="/favoritos">Favoritos</NavLink>
            </nav>
        </header>
    );
}

export default Header;