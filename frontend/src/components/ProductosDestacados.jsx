
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ProductosDestacados.css";
import { obtenerProductos } from "../services/productosService";

function ProductosDestacados() {
    const [productos, setProductos] = useState([]);
    const [favoritos, setFavoritos] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("favoritos") || "[]");
        } catch {
            return [];
        }
    });

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function cargarProductos() {
            try {
                const datos = await obtenerProductos();

                setProductos(
                    datos.filter((producto) => producto.imagen_url)
                );
            } catch {
                setError("No se pudieron cargar los productos.");
            } finally {
                setCargando(false);
            }
        }

        cargarProductos();
    }, []);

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

    if (cargando) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="productos-destacados">
            <div className="productos-destacados-encabezado">
                <h2>Novedades</h2>
                <Link to="/productos">Ver todo →</Link>
            </div>

            <div className="productos-grid">
                {productos.slice(0, 6).map((producto) => {
                    const esFavorito = favoritos.some(
                        (item) => item.id === producto.id
                    );

                    return (
                        <article className="producto-card" key={producto.id}>
                            <div className="producto-imagen">
                                <img
                                    src={producto.imagen_url}
                                    alt={`${producto.marca} ${producto.nombre}`}
                                />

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

                            <div className="producto-informacion">
                                <p className="producto-marca">
                                    {producto.marca}
                                </p>

                                <h3>{producto.nombre}</h3>

                                <strong>
                                    ${Number(producto.precio).toLocaleString("es-AR")}
                                </strong>

                                <Link
                                    to={`/producto/${producto.id}`}
                                    className="boton-producto"
                                >
                                    Ver producto
                                </Link>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default ProductosDestacados;
