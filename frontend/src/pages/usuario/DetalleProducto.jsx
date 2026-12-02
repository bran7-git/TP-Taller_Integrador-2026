
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    obtenerProductoPorId,
    obtenerStockProducto
} from "../../services/productosService";
import "./DetalleProducto.css";

function DetalleProducto() {
    const { id } = useParams();

    const [producto, setProducto] = useState(null);
    const [stock, setStock] = useState([]);
    const [talleSeleccionado, setTalleSeleccionado] = useState("");
    const [colorSeleccionado, setColorSeleccionado] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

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
                setStock(datosStock);
            } catch (error) {
                setError("No se pudo cargar el producto.");
            } finally {
                setCargando(false);
            }
        }

        cargarDatos();
    }, [id]);

    const talles = [...new Set(
        stock.map((item) => Number(item.talle))
    )].sort((a, b) => a - b);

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

    if (cargando) {
        return <p className="detalle-mensaje">Cargando producto...</p>;
    }

    if (error || !producto) {
        return <p className="detalle-error">{error || "Producto no encontrado."}</p>;
    }

    return (
        <main className="detalle-producto">
            <div className="detalle-imagen">
                <span>Imagen no disponible</span>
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
                                key={talle}
                                className={
                                    talleSeleccionado === talle
                                        ? "talle-opcion seleccionado"
                                        : "talle-opcion"
                                }
                                onClick={() => setTalleSeleccionado(talle)}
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
                                key={color.nombre}
                                className={
                                    colorSeleccionado === color.nombre
                                        ? "color-opcion seleccionado"
                                        : "color-opcion"
                                }
                                onClick={() => setColorSeleccionado(color.nombre)}
                            >
                                <span
                                    className="color-circulo"
                                    style={{ backgroundColor: color.codigo }}
                                />
                                {color.nombre}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="detalle-disponibilidad">
                    {!talleSeleccionado || !colorSeleccionado ? (
                        <p>Elegí un talle y un color para consultar el stock.</p>
                    ) : stockDisponible && stockDisponible.cantidad > 0 ? (
                        <p>
                            Stock disponible: <strong>{stockDisponible.cantidad} unidades</strong>
                        </p>
                    ) : (
                        <p className="sin-stock">No hay stock disponible para esta combinación.</p>
                    )}
                </div>
            </section>
        </main>
    );
}

export default DetalleProducto;
