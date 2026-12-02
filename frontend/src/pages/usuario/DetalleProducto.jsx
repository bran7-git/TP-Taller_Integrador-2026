
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    obtenerProductoPorId,
    obtenerStockProducto
} from "../../services/productosService";
import "./DetalleProducto.css";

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

function DetalleProducto() {
    const { id } = useParams();

    const [producto, setProducto] = useState(null);
    const [stock, setStock] = useState([]);
    const [talleSeleccionado, setTalleSeleccionado] = useState("");
    const [colorSeleccionado, setColorSeleccionado] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [imagenError, setImagenError] = useState(false);

    useEffect(() => {
        async function cargarDatos() {
            try {
                setCargando(true);
                setError("");

                const [datosProducto, datosStock] = await Promise.all([
                    obtenerProductoPorId(id),
                    obtenerStockProducto(id)
                ]);

                setProducto(datosProducto);
                setStock(Array.isArray(datosStock) ? datosStock : []);
                setImagenError(false);
            } catch (error) {
                console.error("Error al cargar el detalle:", error);
                setError("No se pudo cargar el producto.");
            } finally {
                setCargando(false);
            }
        }

        cargarDatos();
    }, [id]);

    const talles = [
        ...new Set(stock.map((item) => Number(item.talle)))
    ].sort((a, b) => a - b);

    const colores = [
        ...new Map(
            stock.map((item) => [
                item.color,
                {
                    nombre: item.color,
                    codigo: item.codigo_hex
                }
            ])
        ).values()
    ];

    const stockDisponible = stock.find(
        (item) =>
            Number(item.talle) === Number(talleSeleccionado) &&
            item.color === colorSeleccionado
    );

    function agregarAlCarrito() {
        setMensaje("");

        if (!talleSeleccionado || !colorSeleccionado) {
            setMensaje("Seleccioná un talle y un color.");
            return;
        }

        if (!stockDisponible || Number(stockDisponible.cantidad) <= 0) {
            setMensaje("No hay stock disponible para esta combinación.");
            return;
        }

        const cantidadDisponible = Number(stockDisponible.cantidad);

        const clave = `${producto.id}-${talleSeleccionado}-${colorSeleccionado}`;

        const carrito = leerCarrito();

        const productoExistente = carrito.find(
            (item) => item.clave === clave
        );

        if (productoExistente) {
            if (Number(productoExistente.cantidad) + 1 > cantidadDisponible) {
                setMensaje("No hay más unidades disponibles de este talle y color.");
                return;
            }

            const carritoActualizado = carrito.map((item) =>
                item.clave === clave
                    ? {
                        ...item,
                        cantidad: Number(item.cantidad) + 1
                    }
                    : item
            );

            localStorage.setItem(
                CLAVE_CARRITO,
                JSON.stringify(carritoActualizado)
            );
        } else {
            const nuevoProducto = {
                clave,
                id: producto.id,
                nombre: producto.nombre,
                marca: producto.marca,
                imagen_url: producto.imagen_url,
                precio: Number(producto.precio),
                talle: talleSeleccionado,
                color: colorSeleccionado,
                cantidad: 1,
                stockDisponible: cantidadDisponible
            };

            carrito.push(nuevoProducto);

            localStorage.setItem(
                CLAVE_CARRITO,
                JSON.stringify(carrito)
            );
        }

        setMensaje("¡Producto agregado al carrito!");
    }

    if (cargando) {
        return <p className="detalle-mensaje">Cargando producto...</p>;
    }

    if (error || !producto) {
        return (
            <p className="detalle-error">
                {error || "Producto no encontrado."}
            </p>
        );
    }

    return (
        <main className="detalle-producto">
            <div className="detalle-imagen">
                {producto.imagen_url && !imagenError ? (
                    <img
                        src={producto.imagen_url}
                        alt={producto.nombre}
                        onError={() => setImagenError(true)}
                    />
                ) : (
                    <span>Imagen no disponible</span>
                )}
            </div>

            <section className="detalle-informacion">
                <p className="detalle-marca">{producto.marca}</p>

                <h1>{producto.nombre}</h1>

                <p className="detalle-descripcion">
                    {producto.descripcion}
                </p>

                <p className="detalle-precio">
                    ${Number(producto.precio).toLocaleString("es-AR")}
                </p>

                <div className="detalle-opcion">
                    <h3>Seleccioná tu talle</h3>

                    <div className="detalle-talles">
                        {talles.map((talle) => (
                            <button
                                type="button"
                                key={talle}
                                className={
                                    Number(talleSeleccionado) === talle
                                        ? "talle-opcion seleccionado"
                                        : "talle-opcion"
                                }
                                onClick={() => {
                                    setTalleSeleccionado(talle);
                                    setMensaje("");
                                }}
                            >
                                {talle}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="detalle-opcion">
                    <h3>Seleccioná un color</h3>

                    <div className="detalle-colores">
                        {colores.map((color) => (
                            <button
                                type="button"
                                key={color.nombre}
                                className={
                                    colorSeleccionado === color.nombre
                                        ? "color-opcion seleccionado"
                                        : "color-opcion"
                                }
                                onClick={() => {
                                    setColorSeleccionado(color.nombre);
                                    setMensaje("");
                                }}
                            >
                                <span
                                    className="color-circulo"
                                    style={{
                                        backgroundColor: color.codigo || "#ffffff"
                                    }}
                                />
                                {color.nombre}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="detalle-disponibilidad">
                    {!talleSeleccionado || !colorSeleccionado ? (
                        <p>
                            Elegí un talle y un color para consultar el stock.
                        </p>
                    ) : stockDisponible &&
                        Number(stockDisponible.cantidad) > 0 ? (
                        <p>
                            Stock disponible:{" "}
                            <strong>
                                {stockDisponible.cantidad} unidades
                            </strong>
                        </p>
                    ) : (
                        <p className="sin-stock">
                            No hay stock disponible para esta combinación.
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    className="detalle-boton-carrito"
                    disabled={
                        !talleSeleccionado ||
                        !colorSeleccionado ||
                        !stockDisponible ||
                        Number(stockDisponible.cantidad) <= 0
                    }
                    onClick={agregarAlCarrito}
                >
                    Agregar al carrito
                </button>

                {mensaje && (
                    <p className="detalle-mensaje-carrito">
                        {mensaje}
                    </p>
                )}
            </section>
        </main>
    );
}

export default DetalleProducto;
