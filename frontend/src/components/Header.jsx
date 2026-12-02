
import { Link } from "react-router-dom";
import { UserRound, Search, Heart, ShoppingBag } from "lucide-react";
import logo from "../assets/logo-sneakers.png";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <Link to="/" className="header-logo">
                <img src={logo} alt="Sneakers" />
            </Link>

            <nav className="header-nav">
                <Link to="/hombres">Hombres</Link>
                <Link to="/mujeres">Mujeres</Link>
                <Link to="/ninos">Niños</Link>
                <Link to="/marcas">Marcas</Link>
                <Link to="/categorias">Categorías</Link>
                <Link to="/ofertas">Ofertas</Link>
                <Link to="/novedades">Novedades</Link>
            </nav>

            <div className="header-actions">
                <Link to="/cuenta" title="Mi cuenta">
                    <UserRound size={22} strokeWidth={1.7} />
                </Link>

                <Link to="/buscar" title="Buscar">
                    <Search size={22} strokeWidth={1.7} />
                </Link>

                <Link to="/favoritos" title="Favoritos">
                    <Heart size={22} strokeWidth={1.7} />
                </Link>

                <Link to="/carrito" title="Carrito">
                    <ShoppingBag size={22} strokeWidth={1.7} />
                </Link>
            </div>
        </header>
    );
}

export default Header;
