
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import "./Favoritos.css";

function Favoritos() {
    const favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");

    function eliminarFavorito(id) {
        const actualizados = favoritos.filter(
            (producto) => producto.id !== id
        );

        localStorage.setItem("favoritos", JSON.stringify(actualizados));
        window.location.reload();
    }

    return (
        <main className="pagina-favoritos">
            <div className="favoritos-encabezado">
                <Heart size={28} />
                <h1>MIS FAVORITOS</h1>
                <p>Los productos que guardaste para después.</p>
            </div>

            {favoritos.length === 0 ? (
                <div className="favoritos-vacio">
                    <Heart size={55} strokeWidth={1.2} />
                    <h2>TODAVÍA NO TENÉS FAVORITOS</h2>
                    <p>Explorá nuestro catálogo y guardá tus zapatillas favoritas.</p>
                    <Link to="/productos">EXPLORAR PRODUCTOS</Link>
                </div>
            ) : (
                <div className="favoritos-grid">
                    {favoritos.map((producto) => (
                        <article className="favorito-card" key={producto.id}>
                            <img
                                src={producto.imagen_url}
                                alt={producto.nombre}
                            />

                            <div className="favorito-info">
                                <span>{producto.marca}</span>
                                <h3>{producto.nombre}</h3>
                                <strong>
                                    ${Number(producto.precio).toLocaleString("es-AR")}
                                </strong>

                                <Link to={`/producto/${producto.id}`}>
                                    VER PRODUCTO
                                </Link>
                            </div>

                            <button
                                className="favorito-eliminar"
                                onClick={() => eliminarFavorito(producto.id)}
                                title="Eliminar de favoritos"
                            >
                                <Trash2 size={19} />
                            </button>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Favoritos;
