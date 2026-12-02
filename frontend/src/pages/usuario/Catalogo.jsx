
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerProductos } from "../../services/productosService";
import "./Catalogo.css";

function Catalogo({ deporte = "" }) {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [marca, setMarca] = useState("");
    const [talle, setTalle] = useState("");

    const [favoritos, setFavoritos] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("favoritos") || "[]");
        } catch {
            return [];
        }
    });

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    async function cargarProductos(filtros = {}) {
        try {
            setCargando(true);
            setError("");

            const datos = await obtenerProductos(filtros);
            setProductos(datos);
        } catch {
            setError("No se pudieron cargar los productos.");
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarProductos({ deporte });
    }, [deporte]);

    function buscarProductos(evento) {
        evento.preventDefault();

        cargarProductos({
            buscar: busqueda.trim(),
            marca,
            talle,
            deporte
        });
    }

    function limpiarFiltros() {
        setBusqueda("");
        setMarca("");
        setTalle("");

        cargarProductos({ deporte });
    }

    function alternarFavorito(producto) {
        setFavoritos((actuales) => {
            const existe = actuales.some(
                (item) => item.id === producto.id
            );

            const actualizados = existe
                ? actuales.filter((item) => item.id !== producto.id)
                : [...actuales, producto];

            localStorage.setItem(
                "favoritos",
                JSON.stringify(actualizados)
            );

            return actualizados;
        });
    }

    return (
        <main className="catalogo">
            <div className="catalogo-encabezado">
                <h1>{deporte ? `Zapatillas para ${deporte}` : "Todos los productos"}</h1>
                <p>Encontrá tus zapatillas favoritas</p>
            </div>

            <form className="catalogo-filtros" onSubmit={buscarProductos}>
                <input
                    type="text"
                    placeholder="Buscar zapatillas..."
                    value={busqueda}
                    onChange={(evento) => setBusqueda(evento.target.value)}
                />

                <select
                    value={marca}
                    onChange={(evento) => setMarca(evento.target.value)}
                >
                    <option value="">Todas las marcas</option>
                    <option value="Nike">Nike</option>
                    <option value="Puma">Puma</option>
                    <option value="Adidas">Adidas</option>
                </select>

                <select
                    value={talle}
                    onChange={(evento) => setTalle(evento.target.value)}
                >
                    <option value="">Todos los talles</option>
                    {[38, 39, 40, 41, 42, 43].map((numero) => (
                        <option key={numero} value={numero}>
                            {numero}
                        </option>
                    ))}
                </select>

                <button type="submit" className="catalogo-buscar">
                    Buscar
                </button>

                <button
                    type="button"
                    className="catalogo-limpiar"
                    onClick={limpiarFiltros}
                >
                    Limpiar
                </button>
            </form>

            {cargando && (
                <p className="catalogo-mensaje">Cargando productos...</p>
            )}

            {error && (
                <p className="catalogo-error">{error}</p>
            )}

            {!cargando && !error && productos.length === 0 && (
                <p className="catalogo-mensaje">
                    No se encontraron productos.
                </p>
            )}

            {!cargando && !error && productos.length > 0 && (
                <section className="catalogo-grid">
                    {productos.map((producto) => {
                        const esFavorito = favoritos.some(
                            (item) => item.id === producto.id
                        );

                        return (
                            <article className="catalogo-card" key={producto.id}>
                                <div className="catalogo-imagen">
                                    {producto.imagen_url ? (
                                        <img
                                            src={producto.imagen_url}
                                            alt={`${producto.marca} ${producto.nombre}`}
                                        />
                                    ) : (
                                        <span>Imagen no disponible</span>
                                    )}

                                    <button
                                        type="button"
                                        className={`boton-favorito ${
                                            esFavorito ? "favorito-activo" : ""
                                        }`}
                                        onClick={() => alternarFavorito(producto)}
                                        aria-label={
                                            esFavorito
                                                ? "Quitar de favoritos"
                                                : "Agregar a favoritos"
                                        }
                                        aria-pressed={esFavorito}
                                    >
                                        {esFavorito ? "♥" : "♡"}
                                    </button>
                                </div>

                                <div className="catalogo-info">
                                    <p className="catalogo-marca">
                                        {producto.marca}
                                    </p>

                                    <h2>{producto.nombre}</h2>

                                    <p className="catalogo-precio">
                                        ${Number(producto.precio).toLocaleString("es-AR")}
                                    </p>

                                    <Link
                                        to={`/producto/${producto.id}`}
                                        className="catalogo-boton"
                                    >
                                        Ver producto
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </section>
            )}
        </main>
    );
}

export default Catalogo;
