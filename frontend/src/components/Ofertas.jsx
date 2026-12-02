
import { Link } from "react-router-dom";
import "./Ofertas.css";

function Ofertas() {
    const promociones = [
        {
            id: 1,
            marca: "NIKE",
            nombre: "Air Force 1",
            imagen: "/images/nike-air-force.png",
            precioAnterior: 187500,
            precioActual: 150000,
            descuento: 20,
        },
        {
            id: 2,
            marca: "PUMA",
            nombre: "Suede Classic",
            imagen: "/images/puma-suede.png",
            precioAnterior: 130000,
            precioActual: 110000,
            descuento: 15,
        },
        {
            id: 3,
            marca: "ADIDAS",
            nombre: "Samba",
            imagen: "/images/adidas-samba.png",
            precioAnterior: 180000,
            precioActual: 135000,
            descuento: 25,
        },
    ];

    const formatoPrecio = (precio) =>
        `$${precio.toLocaleString("es-AR")}`;

    return (
        <section className="ofertas">
            <div className="ofertas-encabezado">
                <div>
                    <span className="ofertas-subtitulo">
                        PRECIOS ESPECIALES
                    </span>
                    <h2>OFERTAS</h2>
                    <p>Encontrá tus favoritos a un precio especial.</p>
                </div>

                <Link to="/productos" className="ofertas-ver-todo">
                    VER CATÁLOGO →
                </Link>
            </div>

            <div className="ofertas-grid">
                {promociones.map((producto) => (
                    <article className="oferta-producto" key={producto.id}>
                        <div className="oferta-producto-imagen">
                            <span className="oferta-descuento">
                                -{producto.descuento}%
                            </span>

                            <img
                                src={producto.imagen}
                                alt={`${producto.marca} ${producto.nombre}`}
                            />
                        </div>

                        <div className="oferta-producto-info">
                            <span className="oferta-marca">
                                {producto.marca}
                            </span>

                            <h3>{producto.nombre}</h3>

                            <div className="oferta-precios">
                                <span className="precio-anterior">
                                    {formatoPrecio(producto.precioAnterior)}
                                </span>

                                <strong>
                                    {formatoPrecio(producto.precioActual)}
                                </strong>
                            </div>

                            <Link
                                to={`/producto/${producto.id}`}
                                className="oferta-boton"
                            >
                                VER PRODUCTO →
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Ofertas;
