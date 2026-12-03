
import { useEffect, useState } from "react";
import "./SeguimientoEnvio.css";

const etapas = [
    {
        estado: "pendiente",
        titulo: "Pedido recibido",
        descripcion: "Recibimos tu compra."
    },
    {
        estado: "en_preparacion",
        titulo: "En preparación",
        descripcion: "Estamos preparando tus productos."
    },
    {
        estado: "enviado",
        titulo: "En camino",
        descripcion: "Tu pedido fue despachado."
    },
    {
        estado: "entregado",
        titulo: "Entregado",
        descripcion: "Tu pedido llegó a destino."
    }
];

function obtenerProgreso(estado) {
    if (estado === "cancelado") return -1;

    return etapas.findIndex((etapa) => etapa.estado === estado);
}

function SeguimientoEnvio() {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("sneakers_token");

        if (!token) {
            setError("Tenés que iniciar sesión para ver tus pedidos.");
            setCargando(false);
            return;
        }

        fetch("http://localhost:3001/api/pedidos/mis-compras", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(async (respuesta) => {
                const datos = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(
                        datos.error || "No se pudieron cargar tus pedidos."
                    );
                }

                setPedidos(datos.pedidos || []);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return (
            <main className="seguimiento">
                <p className="seguimiento-mensaje">
                    Cargando tus pedidos...
                </p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="seguimiento">
                <h1>Seguí tu envío</h1>
                <p className="seguimiento-error">{error}</p>
            </main>
        );
    }

    return (
        <main className="seguimiento">
            <h1>Seguí tu envío</h1>
            <p className="seguimiento-subtitulo">
                Consultá el estado de tus compras.
            </p>

            {pedidos.length === 0 ? (
                <div className="seguimiento-vacio">
                    <h2>Todavía no tenés compras</h2>
                    <p>
                        Cuando realices una compra, vas a poder seguir su estado
                        desde acá.
                    </p>
                </div>
            ) : (
                <div className="seguimiento-lista">
                    {pedidos.map((pedido) => {
                        const progreso = obtenerProgreso(pedido.estado);

                        return (
                            <section
                                className="seguimiento-pedido"
                                key={pedido.id}
                            >
                                <div className="seguimiento-pedido-header">
                                    <div>
                                        <h2>Pedido #{pedido.id}</h2>
                                        <p>
                                            Fecha:{" "}
                                            {new Date(
                                                pedido.fecha_pedido
                                            ).toLocaleDateString("es-AR")}
                                        </p>
                                    </div>

                                    <span
                                        className={`seguimiento-estado ${pedido.estado === "cancelado"
                                            ? "cancelado"
                                            : ""
                                            }`}
                                    >
                                        {pedido.estado.replaceAll("_", " ")}
                                    </span>
                                </div>

                                {pedido.estado === "cancelado" ? (
                                    <p className="seguimiento-cancelado">
                                        Este pedido fue cancelado.
                                    </p>
                                ) : (
                                    <div className="seguimiento-etapas">
                                        {etapas.map((etapa, index) => {
                                            const completada =
                                                progreso >= index;
                                            const actual =
                                                progreso === index;

                                            return (
                                                <div
                                                    className={`seguimiento-etapa ${completada
                                                        ? "completada"
                                                        : ""
                                                        } ${actual ? "actual" : ""
                                                        }`}
                                                    key={etapa.estado}
                                                >
                                                    <div className="seguimiento-etapa-marca">
                                                        {completada ? "✓" : index + 1}
                                                    </div>

                                                    <div>
                                                        <h3>{etapa.titulo}</h3>
                                                        <p>
                                                            {etapa.descripcion}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}

                                <div className="seguimiento-productos">
                                    <h3>Productos</h3>

                                    {pedido.productos.map((producto) => (
                                        <div
                                            className="seguimiento-producto"
                                            key={producto.id}
                                        >
                                            {producto.imagen_url && (
                                                <img
                                                    src={producto.imagen_url}
                                                    alt={producto.nombre_producto}
                                                />
                                            )}

                                            <div>
                                                <strong>
                                                    {producto.nombre_producto}
                                                </strong>
                                                <p>
                                                    {producto.marca} · Talle{" "}
                                                    {producto.talle} ·{" "}
                                                    {producto.color}
                                                </p>
                                                <p>
                                                    Cantidad:{" "}
                                                    {producto.cantidad}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="seguimiento-total">
                                    Total: $
                                    {Number(pedido.total).toLocaleString("es-AR")}
                                </div>
                            </section>
                        );
                    })}
                </div>
            )}
        </main>
    );
}

export default SeguimientoEnvio;
