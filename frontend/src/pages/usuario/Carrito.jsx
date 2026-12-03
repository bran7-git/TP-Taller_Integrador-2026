
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Carrito.css";

const CLAVE_CARRITO = "sneakers_carrito";

function leerCarrito() {
    try {
        const datos = JSON.parse(
            localStorage.getItem(CLAVE_CARRITO) || "[]"
        );

        return Array.isArray(datos) ? datos : [];
    } catch {
        return [];
    }
}

function Carrito() {
    const [productos, setProductos] = useState(leerCarrito);
    const [procesando, setProcesando] = useState(false);
    const [error, setError] = useState("");
    const [pedidoConfirmado, setPedidoConfirmado] = useState(null);

    useEffect(() => {
        localStorage.setItem(
            CLAVE_CARRITO,
            JSON.stringify(productos)
        );
    }, [productos]);

    function eliminarProducto(clave) {
        setProductos((actuales) =>
            actuales.filter(
                (producto) => producto.clave !== clave
            )
        );
    }

    function cambiarCantidad(clave, cambio) {
        setProductos((actuales) =>
            actuales.map((producto) => {
                if (producto.clave !== clave) {
                    return producto;
                }

                const nuevaCantidad =
                    Number(producto.cantidad) + cambio;

                const stockMaximo =
                    Number(producto.stockDisponible) || 99;

                if (
                    nuevaCantidad < 1 ||
                    nuevaCantidad > stockMaximo
                ) {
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
            suma +
            Number(producto.precio) *
            Number(producto.cantidad),
        0
    );

    async function finalizarCompra() {
        setError("");
        setPedidoConfirmado(null);

        if (productos.length === 0) {
            setError("Tu carrito está vacío.");
            return;
        }

        const token = localStorage.getItem("sneakers_token");

        if (!token) {
            setError(
                "Iniciá sesión para poder finalizar tu compra."
            );
            return;
        }

        setProcesando(true);

        try {
            const respuesta = await fetch(
                "http://localhost:3001/api/pedidos",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        productos: productos.map((producto) => ({
                            id: producto.id,
                            talle: producto.talle,
                            color: producto.color,
                            cantidad: producto.cantidad
                        }))
                    })
                }
            );

            const datos = await respuesta
                .json()
                .catch(() => ({}));

            if (!respuesta.ok) {
                throw new Error(
                    datos.error ||
                    "No se pudo completar la compra."
                );
            }

            setPedidoConfirmado(datos.pedido);

            setProductos([]);
            localStorage.removeItem(CLAVE_CARRITO);
        } catch (error) {
            setError(
                error.message ||
                "No se pudo conectar con el servidor."
            );
        } finally {
            setProcesando(false);
        }
    }

    if (pedidoConfirmado) {
        return (
            <main className="carrito-pagina">
                <section className="carrito-vacio">
                    <h1>¡Compra realizada!</h1>

                    <p>
                        Tu pedido se registró correctamente.
                    </p>

                    <p>
                        Número de pedido:{" "}
                        <strong>
                            #{pedidoConfirmado.id}
                        </strong>
                    </p>

                    <p>
                        Total confirmado:{" "}
                        <strong>
                            $
                            {Number(
                                pedidoConfirmado.total
                            ).toLocaleString("es-AR")}
                        </strong>
                    </p>

                    <Link
                        to="/productos"
                        className="carrito-boton"
                    >
                        Volver a la tienda
                    </Link>

                    <Link
                        to="/productos"
                        className="carrito-seguir"
                    >
                        Seguir comprando
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="carrito-pagina">
            <h1>Mi carrito</h1>

            {error && (
                <p className="carrito-error">
                    {error}
                    {error.includes("Iniciá sesión") && (
                        <>
                            {" "}
                            <Link to="/login">
                                Iniciar sesión
                            </Link>
                        </>
                    )}
                </p>
            )}

            {productos.length === 0 ? (
                <section className="carrito-vacio">
                    <p>Tu carrito está vacío.</p>

                    <Link
                        to="/productos"
                        className="carrito-boton"
                    >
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

                                    <p>
                                        Talle: {producto.talle}
                                    </p>

                                    <p>
                                        Color: {producto.color}
                                    </p>

                                    <strong>
                                        $
                                        {Number(
                                            producto.precio
                                        ).toLocaleString("es-AR")}
                                    </strong>

                                    <div className="carrito-cantidad">
                                        <button
                                            type="button"
                                            disabled={procesando}
                                            onClick={() =>
                                                cambiarCantidad(
                                                    producto.clave,
                                                    -1
                                                )
                                            }
                                        >
                                            −
                                        </button>

                                        <span>
                                            {producto.cantidad}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={procesando}
                                            onClick={() =>
                                                cambiarCantidad(
                                                    producto.clave,
                                                    1
                                                )
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        className="carrito-quitar"
                                        disabled={procesando}
                                        onClick={() =>
                                            eliminarProducto(
                                                producto.clave
                                            )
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
                            Total estimado:{" "}
                            <strong>
                                ${total.toLocaleString("es-AR")}
                            </strong>
                        </p>

                        <button
                            type="button"
                            className="carrito-boton"
                            disabled={procesando}
                            onClick={finalizarCompra}
                        >
                            {procesando
                                ? "Procesando compra..."
                                : "Finalizar compra"}
                        </button>

                        <Link
                            to="/productos"
                            className="carrito-seguir"
                        >
                            Seguir comprando
                        </Link>
                    </section>
                </>
            )}
        </main>
    );
}

export default Carrito;
