
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../../assets/logo-sneakers.png";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    async function iniciarSesion(e) {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            const respuesta = await fetch(
                "http://localhost:3001/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setError(datos.error || "No se pudo iniciar sesión");
                return;
            }

            localStorage.setItem("sneakers_token", datos.token);
            localStorage.setItem(
                "sneakers_usuario",
                JSON.stringify(datos.usuario)
            );

            if (datos.usuario.rol === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }
        } catch (error) {
            setError("No se pudo conectar con el servidor");
        } finally {
            setCargando(false);
        }
    }

    return (
        <main
            className="login-pagina">
            <section className="login-contenedor">
                <Link to="/" className="login-logo">
                    <img
                        src={logo}
                        alt="Sneakers - Tu estilo. Tu paso."
                    />
                </Link>

                <h1>Iniciá sesión</h1>

                <p className="login-descripcion">
                    Entrá a tu cuenta y disfrutá de tus zapatillas favoritas.
                </p>

                <form onSubmit={iniciarSesion} className="login-formulario">
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Ingresá tu email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Ingresá tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-boton"
                        disabled={cargando}
                    >
                        {cargando ? "Ingresando..." : "Iniciar sesión"}
                    </button>
                </form>

                <div className="login-separador">
                    <span>o</span>
                </div>

                <button
                    type="button"
                    className="login-boton-google"
                    disabled
                >
                    Continuar con Google
                </button>

                <p className="login-registro">
                    ¿No tenés cuenta?{" "}
                    <Link to="/registrarse">Registrate</Link>
                </p>

                <Link to="/" className="login-volver">
                    Volver a la tienda
                </Link>
            </section>
        </main>
    );
}

export default Login;
