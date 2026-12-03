
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Eye, ChevronDown, ChevronUp } from "lucide-react";
import "./MisCompras.css";

function formatearPrecio(precio) {
    return Number(precio).toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
    });
}

function formatearFecha(fecha) {
    return new Date(fecha).toLocaleDateString("es-AR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
}

function obtenerEstado(estado) {
    const estados = {
        pendiente: "Pendiente",
        en_preparacion: "En preparación",
        enviado: "Enviado",
        entregado: "Entregado",
        cancelado: "Cancelado",
    };

    return estados[estado] || estado;
}

function MisCompras() {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [pedidoAbierto, setPedidoAbierto] = useState(null);

    useEffect(() => {
        async function cargarPedidos() {
            const token = localStorage.getItem("sneakers_token");

            if (!token) {
                setError("Iniciá sesión para consultar tus compras.");
                setCargando(false);
                return;
            }

            try {
                const respuesta = await fetch(
                    "http://localhost:3001/api/pedidos/mis-compras",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const datos = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(
                        datos.error || "No se pudieron cargar tus compras."
                    );
                }

                setPedidos(Array.isArray(datos.pedidos) ? datos.pedidos : []);
            } catch (error) {
                setError(error.message || "Error al conectar con el servidor.");
            } finally {
                setCargando(false);
            }
        }

        cargarPedidos();
    }, []);

    function alternarDetalle(id) {
        setPedidoAbierto((actual) => actual === id ? null : id);
    }

    return (
        <main className="mis-compras-pagina">
            <div className="mis-compras-migas">
                <Link to="/">Inicio</Link>
                <span>›</span>
                <span>Mis compras</span>
            </div>

            <header className="mis-compras-encabezado">
                <h1>Mis compras</h1>
                <p>Consultá el detalle y el estado de tus pedidos.</p>
            </header>

            {cargando && (
                <div className="mis-compras-mensaje">
                    Cargando tus compras...
                </div>
            )}

            {!cargando && error && (
                <div className="mis-compras-error">
                    {error}
                    {error.includes("Iniciá sesión") && (
                        <Link to="/login">Iniciar sesión</Link>
                    )}
                </div>
            )}

            {!cargando && !error && pedidos.length === 0 && (
                <section className="mis-compras-vacio">
                    <Package size={42} />
                    <h2>Todavía no tenés compras</h2>
                    <p>Cuando realices un pedido, lo vas a encontrar acá.</p>
                    <Link to="/productos" className="mis-compras-boton">
                        Ir a la tienda
                    </Link>
                </section>
            )}

            {!cargando && !error && pedidos.length > 0 && (
                <section className="mis-compras-lista">
                    {pedidos.map((pedido) => {
                        const abierto = pedidoAbierto === pedido.id;

                        return (
                            <article
                                className="mis-compras-pedido"
                                key={pedido.id}
                            >
                                <div className="mis-compras-pedido-superior">
                                    <div>
                                        <strong>
                                            Pedido #SKN-{String(pedido.id).padStart(6, "0")}
                                        </strong>
                                        <span className="mis-compras-fecha">
                                            {formatearFecha(pedido.fecha_pedido)}
                                        </span>
                                    </div>

                                    <span
                                        className={`mis-compras-estado estado-${pedido.estado}`}
                                    >
                                        {obtenerEstado(pedido.estado)}
                                    </span>
                                </div>

                                <div className="mis-compras-pedido-resumen">
                                    <div className="mis-compras-productos-resumen">
                                        {pedido.productos?.slice(0, 2).map((producto) => (
                                            <div
                                                className="mis-compras-producto-mini"
                                                key={producto.id}
                                            >
                                                <img
                                                    src={producto.imagen_url}
                                                    alt={producto.nombre_producto}
                                                />
                                                <div>
                                                    <strong>{producto.nombre_producto}</strong>
                                                    <span>
                                                        {producto.marca} · Talle {producto.talle}
                                                    </span>
                                                    <span>
                                                        Cantidad: {producto.cantidad}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}

                                        {pedido.productos?.length > 2 && (
                                            <p className="mis-compras-mas-productos">
                                                +{pedido.productos.length - 2} productos más
                                            </p>
                                        )}
                                    </div>

                                    <div className="mis-compras-total">
                                        <span>Total</span>
                                        <strong>{formatearPrecio(pedido.total)}</strong>
                                    </div>
                                </div>

                                <div className="mis-compras-pedido-acciones">
                                    <button
                                        type="button"
                                        onClick={() => alternarDetalle(pedido.id)}
                                    >
                                        <Eye size={16} />
                                        {abierto ? "Ocultar detalle" : "Ver detalle"}
                                        {abierto
                                            ? <ChevronUp size={16} />
                                            : <ChevronDown size={16} />
                                        }
                                    </button>
                                </div>

                                {abierto && (
                                    <div className="mis-compras-detalle">
                                        <h3>Detalle del pedido</h3>

                                        {pedido.productos?.map((producto) => (
                                            <div
                                                className="mis-compras-detalle-producto"
                                                key={producto.id}
                                            >
                                                <img
                                                    src={producto.imagen_url}
                                                    alt={producto.nombre_producto}
                                                />

                                                <div>
                                                    <strong>{producto.nombre_producto}</strong>
                                                    <span>{producto.marca}</span>
                                                    <span>
                                                        Talle: {producto.talle} · Color: {producto.color}
                                                    </span>
                                                    <span>
                                                        Cantidad: {producto.cantidad}
                                                    </span>
                                                </div>

                                                <strong>
                                                    {formatearPrecio(producto.subtotal)}
                                                </strong>
                                            </div>
                                        ))}

                                        <div className="mis-compras-detalle-total">
                                            Total del pedido:{" "}
                                            <strong>
                                                {formatearPrecio(pedido.total)}
                                            </strong>
                                        </div>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </section>
            )}
        </main>
    );
}

export default MisCompras;
