
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    UserRound,
    Package,
    Truck,
    RotateCcw,
    MapPin,
    LogOut,
    LockKeyhole,
} from "lucide-react";

import "./MiCuenta.css";

function MiCuenta() {
    const navigate = useNavigate();

    const [usuario, setUsuario] = useState(() => {
        try {
            const usuarioGuardado = localStorage.getItem("sneakers_usuario");
            return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
        } catch {
            return null;
        }
    });

    const token = localStorage.getItem("sneakers_token");

    function cerrarSesion() {
        localStorage.removeItem("sneakers_token");
        localStorage.removeItem("sneakers_usuario");
        setUsuario(null);
        navigate("/login");
    }

    if (!token || !usuario) {
        return (
            <main className="cuenta-sin-sesion">
                <h1>Necesitás iniciar sesión</h1>
                <p>Iniciá sesión para acceder a tu cuenta.</p>

                <Link to="/login" className="cuenta-boton-principal">
                    Iniciar sesión
                </Link>
            </main>
        );
    }

    const opciones = [
        {
            nombre: "Mi cuenta",
            Icono: UserRound,
            ruta: "/cuenta",
            activa: true,
        },
        {
            nombre: "Mis compras",
            Icono: Package,
            ruta: "/mis-compras",
            disponible: true,
        },
        {
            nombre: "Seguí tu envío",
            Icono: Truck,
            ruta: "/seguimiento",
            disponible: true
        },
        {
            nombre: "Devoluciones",
            Icono: RotateCcw,
            disponible: false,
        },
        {
            nombre: "Direcciones",
            Icono: MapPin,
            disponible: false,
        },
    ];

    return (
        <main className="mi-cuenta-pagina">
            <div className="mi-cuenta-migas">
                <Link to="/">Inicio</Link>
                <span>›</span>
                <span>Mi cuenta</span>
            </div>

            <div className="mi-cuenta-layout">
                <aside className="mi-cuenta-sidebar">
                    <nav className="mi-cuenta-menu">
                        {opciones.map(
                            ({ nombre, Icono, activa, disponible, ruta }) => {
                                const contenido = (
                                    <>
                                        <Icono size={19} strokeWidth={1.8} />
                                        <span>{nombre}</span>

                                        {!disponible && !activa && (
                                            <small>Próximamente</small>
                                        )}
                                    </>
                                );

                                const className = `mi-cuenta-menu-item ${activa ? "activo" : ""
                                    } ${!disponible && !activa
                                        ? "deshabilitado"
                                        : ""
                                    }`;

                                if (disponible && ruta) {
                                    return (
                                        <Link
                                            key={nombre}
                                            to={ruta}
                                            className={className}
                                        >
                                            {contenido}
                                        </Link>
                                    );
                                }

                                return (
                                    <div
                                        key={nombre}
                                        className={className}
                                        title={
                                            !disponible && !activa
                                                ? "Próximamente"
                                                : ""
                                        }
                                    >
                                        {contenido}
                                    </div>
                                );
                            }
                        )}
                    </nav>

                    <button
                        type="button"
                        className="mi-cuenta-cerrar"
                        onClick={cerrarSesion}
                    >
                        <LogOut size={18} />
                        <span>Cerrar sesión</span>
                    </button>
                </aside>

                <section className="mi-cuenta-contenido">
                    <div className="mi-cuenta-titulo">
                        <h1>Mi cuenta</h1>
                        <p>Gestioná tus datos personales.</p>
                    </div>

                    <div className="mi-cuenta-card">
                        <div className="mi-cuenta-perfil">
                            <div className="mi-cuenta-avatar">
                                <UserRound size={38} strokeWidth={1.4} />
                            </div>

                            <div className="mi-cuenta-perfil-datos">
                                <h2>{usuario.nombre}</h2>
                                <p>{usuario.email}</p>
                            </div>

                            <span className="mi-cuenta-etiqueta">
                                {usuario.rol === "admin"
                                    ? "Administrador"
                                    : "Cliente"}
                            </span>
                        </div>

                        <div className="mi-cuenta-separador" />

                        <h3>Datos personales</h3>

                        <div className="mi-cuenta-campos">
                            <div className="mi-cuenta-campo">
                                <label htmlFor="cuenta-nombre">Nombre</label>

                                <div className="mi-cuenta-input-con-icono">
                                    <input
                                        id="cuenta-nombre"
                                        type="text"
                                        value={usuario.nombre || ""}
                                        readOnly
                                    />
                                    <LockKeyhole size={15} />
                                </div>
                            </div>

                            <div className="mi-cuenta-campo">
                                <label htmlFor="cuenta-email">Email</label>

                                <div className="mi-cuenta-input-con-icono">
                                    <input
                                        id="cuenta-email"
                                        type="email"
                                        value={usuario.email || ""}
                                        readOnly
                                    />
                                    <LockKeyhole size={15} />
                                </div>
                            </div>
                        </div>

                        <div className="mi-cuenta-aviso">
                            <LockKeyhole size={16} />
                            <p>
                                Tus datos se muestran de forma segura.
                                Próximamente vas a poder editarlos desde esta
                                sección.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default MiCuenta;
