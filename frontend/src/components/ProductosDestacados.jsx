
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ProductosDestacados.css";
import { obtenerProductos } from "../services/productosService";

function ProductosDestacados() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function cargarProductos() {
            try {
                const datos = await obtenerProductos();
                setProductos(datos);
            } catch (error) {
                setError("No se pudieron cargar los productos.");
            } finally {
                setCargando(false);
            }
        }

        cargarProductos();
    }, []);

    if (cargando) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <section className="productos-destacados">
            <h2>Novedades</h2>

            <div className="productos-grid">
                {productos.slice(0, 3).map((producto) => (
                    <article className="producto-card" key={producto.id}>
                        <div className="producto-imagen">
                            {producto.imagen_url ? (
                                <img
                                    src={producto.imagen_url}
                                    alt={producto.nombre}
                                />
                            ) : (
                                <span>Imagen no disponible</span>
                            )}
                        </div>

                        <p>{producto.marca}</p>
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
                    </article>
                ))}
            </div>
        </section>
    );
}

export default ProductosDestacados;
