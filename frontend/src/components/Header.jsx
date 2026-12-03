
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
    LogOut,
} from "lucide-react";

import logo from "../assets/logo-sneakers.png";
import "./Header.css";

function Header() {
    const navigate = useNavigate();
    const [menuCuentaAbierto, setMenuCuentaAbierto] = useState(false);

    const token = localStorage.getItem("sneakers_token");
    const usuarioGuardado = localStorage.getItem("sneakers_usuario");

    let usuario = null;

    try {
        usuario = usuarioGuardado
            ? JSON.parse(usuarioGuardado)
            : null;
    } catch {
        usuario = null;
    }

    const usuarioAutenticado = Boolean(token && usuario);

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

    function cerrarMenuCuenta() {
        setMenuCuentaAbierto(false);
    }

    function cerrarSesion() {
        localStorage.removeItem("sneakers_token");
        localStorage.removeItem("sneakers_usuario");

        setMenuCuentaAbierto(false);
        navigate("/login");
    }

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
                    <span
                        className="header-dropdown-trigger"
                        tabIndex={0}
                    >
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
                {/* MENÚ DE CUENTA */}
                <div
                    className={`header-account ${menuCuentaAbierto ? "cuenta-abierta" : ""
                        }`}
                    onMouseEnter={() => setMenuCuentaAbierto(true)}
                    onMouseLeave={() => setMenuCuentaAbierto(false)}
                >
                    <button
                        type="button"
                        className="header-account-trigger"
                        title="Mi cuenta"
                        aria-label="Abrir menú de cuenta"
                        aria-expanded={menuCuentaAbierto}
                        onClick={() =>
                            setMenuCuentaAbierto((abierto) => !abierto)
                        }
                    >
                        <UserRound size={22} strokeWidth={1.7} />
                    </button>

                    <div className="account-menu">
                        {usuarioAutenticado ? (
                            <>
                                <div className="account-menu-user">
                                    <div className="account-menu-avatar">
                                        <UserRound size={23} />
                                    </div>

                                    <div className="account-menu-user-info">
                                        <strong>
                                            Hola, {usuario.nombre}
                                        </strong>
                                        <span>{usuario.email}</span>
                                    </div>
                                </div>

                                <div className="account-menu-divider" />

                                <Link
                                    to="/cuenta"
                                    className="account-menu-link"
                                    onClick={cerrarMenuCuenta}
                                >
                                    <UserRound size={17} />
                                    Mi cuenta
                                </Link>

                                {usuario.rol === "admin" && (
                                    <Link
                                        to="/admin"
                                        className="account-menu-link"
                                        onClick={cerrarMenuCuenta}
                                    >
                                        <Shield size={17} />
                                        Panel de administración
                                    </Link>
                                )}

                                <div className="account-menu-divider" />

                                <button
                                    type="button"
                                    className="account-menu-link account-menu-logout"
                                    onClick={cerrarSesion}
                                >
                                    <LogOut size={17} />
                                    Cerrar sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <div className="account-menu-guest">
                                    <strong>¡Bienvenido a Sneakers!</strong>
                                    <span>
                                        Iniciá sesión para acceder a tu cuenta.
                                    </span>
                                </div>

                                <Link
                                    to="/login"
                                    className="account-menu-login"
                                    onClick={cerrarMenuCuenta}
                                >
                                    Iniciar sesión
                                </Link>

                                <Link
                                    to="/registrarse"
                                    className="account-menu-register"
                                    onClick={cerrarMenuCuenta}
                                >
                                    Crear cuenta
                                </Link>
                            </>
                        )}
                    </div>
                </div>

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
