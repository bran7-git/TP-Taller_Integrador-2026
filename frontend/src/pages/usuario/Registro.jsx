
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../../assets/logo-sneakers.png";

function Registro() {
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    async function registrarUsuario(e) {
        e.preventDefault();

        setError("");
        setMensaje("");

        if (password.length < 8) {
            setError("La contraseña debe tener al menos 8 caracteres");
            return;
        }

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        setCargando(true);

        try {
            const respuesta = await fetch(
                "http://localhost:3001/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nombre,
                        email,
                        password
                    })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setError(datos.error || "No se pudo crear la cuenta");
                return;
            }

            setMensaje("¡Cuenta creada correctamente! Ya podés iniciar sesión.");

            setNombre("");
            setEmail("");
            setPassword("");
            setConfirmarPassword("");

        } catch (error) {
            setError("No se pudo conectar con el servidor");
        } finally {
            setCargando(false);
        }
    }

    return (
        <main className="login-pagina">
            <section className="login-contenedor">
                <Link to="/" className="login-logo">
                    <img
                        src={logo}
                        alt="Sneakers - Tu estilo. Tu paso."
                    />
                </Link>

                <h1>Crear cuenta</h1>

                <p className="login-descripcion">
                    Registrate y empezá a disfrutar de Sneakers.
                </p>

                <form
                    onSubmit={registrarUsuario}
                    className="login-formulario"
                >
                    <label htmlFor="nombre">Nombre completo</label>
                    <input
                        id="nombre"
                        type="text"
                        placeholder="Ingresá tu nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="registro-email">
                        Correo electrónico
                    </label>
                    <input
                        id="registro-email"
                        type="email"
                        placeholder="Ingresá tu email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="registro-password">
                        Contraseña
                    </label>
                    <input
                        id="registro-password"
                        type="password"
                        placeholder="Mínimo 8 caracteres"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        minLength={8}
                        required
                    />

                    <label htmlFor="confirmar-password">
                        Confirmar contraseña
                    </label>
                    <input
                        id="confirmar-password"
                        type="password"
                        placeholder="Repetí tu contraseña"
                        value={confirmarPassword}
                        onChange={(e) => setConfirmarPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    {mensaje && (
                        <p className="login-descripcion">
                            {mensaje}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-boton"
                        disabled={cargando}
                    >
                        {cargando ? "Creando cuenta..." : "Registrarme"}
                    </button>
                </form>

                {mensaje && (
                    <p className="login-registro">
                        <button
                            type="button"
                            className="login-boton"
                            onClick={() => navigate("/login")}
                        >
                            Ir a iniciar sesión
                        </button>
                    </p>
                )}

                <p className="login-registro">
                    ¿Ya tenés cuenta?{" "}
                    <Link to="/login">Iniciá sesión</Link>
                </p>

                <Link to="/" className="login-volver">
                    Volver a la tienda
                </Link>
            </section>
        </main>
    );
}

export default Registro;
