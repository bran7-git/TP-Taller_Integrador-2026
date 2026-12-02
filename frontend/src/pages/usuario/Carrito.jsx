
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Carrito.css";

const CLAVE_CARRITO = "sneakers_carrito";

function leerCarrito() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || "[]");
        return Array.isArray(datos) ? datos : [];
    } catch {
        return [];
    }
}

function Carrito() {
    const [productos, setProductos] = useState(leerCarrito);

    useEffect(() => {
        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(productos));
    }, [productos]);

    function eliminarProducto(clave) {
        setProductos((actuales) =>
            actuales.filter((producto) => producto.clave !== clave)
        );
    }

    function cambiarCantidad(clave, cambio) {
        setProductos((actuales) =>
            actuales.map((producto) => {
                if (producto.clave !== clave) {
                    return producto;
                }

                const nuevaCantidad = producto.cantidad + cambio;
                const stockMaximo = Number(producto.stockDisponible) || 99;

                if (nuevaCantidad < 1 || nuevaCantidad > stockMaximo) {
                    return producto;
                }

                return {
                    ...producto,
                    cantidad: nuevaCantidad
                };
            })
        );
    }

    const total = productos.reduce(
        (suma, producto) =>
            suma + Number(producto.precio) * Number(producto.cantidad),
        0
    );

    return (
        <main className="carrito-pagina">
            <h1>Mi carrito</h1>

            {productos.length === 0 ? (
                <section className="carrito-vacio">
                    <p>Tu carrito está vacío.</p>
                    <Link to="/productos" className="carrito-boton">
                        Ver productos
                    </Link>
                </section>
            ) : (
                <>
                    <section className="carrito-lista">
                        {productos.map((producto) => (
                            <article
                                className="carrito-producto"
                                key={producto.clave}
                            >
                                <img
                                    src={producto.imagen_url}
                                    alt={`${producto.marca} ${producto.nombre}`}
                                />

                                <div className="carrito-producto-info">
                                    <h2>{producto.nombre}</h2>
                                    <p>{producto.marca}</p>
                                    <p>Talle: {producto.talle}</p>
                                    <p>Color: {producto.color}</p>

                                    <strong>
                                        ${Number(producto.precio).toLocaleString("es-AR")}
                                    </strong>

                                    <div className="carrito-cantidad">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                cambiarCantidad(producto.clave, -1)
                                            }
                                        >
                                            −
                                        </button>

                                        <span>{producto.cantidad}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                cambiarCantidad(producto.clave, 1)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        className="carrito-quitar"
                                        onClick={() =>
                                            eliminarProducto(producto.clave)
                                        }
                                    >
                                        Quitar producto
                                    </button>
                                </div>
                            </article>
                        ))}
                    </section>

                    <section className="carrito-resumen">
                        <h2>Resumen de compra</h2>

                        <p>
                            Total:{" "}
                            <strong>
                                ${total.toLocaleString("es-AR")}
                            </strong>
                        </p>

                        <button
                            type="button"
                            className="carrito-boton"
                            onClick={() =>
                                alert("La función de finalizar compra estará disponible próximamente.")
                            }
                        >
                            Finalizar compra
                        </button>

                        <Link to="/productos" className="carrito-seguir">
                            Seguir comprando
                        </Link>
                    </section>
                </>
            )}
        </main>
    );
}

export default Carrito;
