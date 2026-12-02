
import { Link } from "react-router-dom";
import {
    UserRound,
    Search,
    Heart,
    ShoppingBag,
    CircleDot,
    Dumbbell,
    Bike,
    Table2,
    Circle,
    Shield,
    Goal,
    Hand,
    Swords,
    Trophy,
    Footprints,
    Volleyball,
    Waves,
} from "lucide-react";

import logo from "../assets/logo-sneakers.png";
import "./Header.css";

function Header() {
    const actividades = [
        { nombre: "Básquet", slug: "basquet", Icono: CircleDot },
        { nombre: "Fútbol", slug: "futbol", Icono: Goal },
        { nombre: "Gym", slug: "gym", Icono: Dumbbell },
        { nombre: "Ping Pong", slug: "ping-pong", Icono: Table2 },
        { nombre: "Ciclismo", slug: "ciclismo", Icono: Bike },
        { nombre: "Tenis", slug: "tenis", Icono: Circle },
        { nombre: "Boxeo", slug: "boxeo", Icono: Shield },
        { nombre: "Rugby", slug: "rugby", Icono: CircleDot },
        { nombre: "Handball", slug: "handball", Icono: Hand },
        { nombre: "Hockey", slug: "hockey", Icono: Swords },
        { nombre: "Golf", slug: "golf", Icono: Trophy },
        { nombre: "Running", slug: "running", Icono: Footprints },
        { nombre: "Vóley", slug: "voley", Icono: Volleyball },
        { nombre: "Pádel", slug: "padel", Icono: Waves },
    ];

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

                <div className="header-dropdown">
                    <span className="header-dropdown-trigger" tabIndex={0}>
                        Categorías
                        <span className="dropdown-flecha">⌄</span>
                    </span>

                    <div className="dropdown-menu">
                        <div className="dropdown-grid">
                            {actividades.map(({ nombre, slug, Icono }) => (
                                <Link
                                    to={`/deportes/${slug}`}
                                    className="dropdown-item"
                                    key={slug}
                                >
                                    <Icono size={25} strokeWidth={1.7} />
                                    <span>{nombre}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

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
