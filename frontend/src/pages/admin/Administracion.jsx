import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    Package,
    Star,
    Users,
    ChartNoAxesColumn,
    UserRound,
    Plus,
    Eye,
    Truck,
    CreditCard,
    ShieldCheck,
    RefreshCcw,
    Store,
    Trash2,
} from "lucide-react";

import "./Administracion.css";

const secciones = [
    { nombre: "Dashboard", icono: LayoutDashboard },
    { nombre: "Productos", icono: Package },
    { nombre: "Pedidos", icono: Truck },
    { nombre: "Promociones", icono: Star },
    { nombre: "Usuarios", icono: Users },
    { nombre: "Estadísticas", icono: ChartNoAxesColumn },
];

function Administracion() {
    const [seccionActiva, setSeccionActiva] = useState("Dashboard");

    function cambiarSeccion(seccion) {
        setSeccionActiva(seccion);
    }

    return (
        <div className="admin">
            {/* HEADER */}
            <header className="admin-header">
                <div className="admin-logo">
                    <span className="admin-logo-s">S</span>
                    <div>
                        <strong>SNEAKERS</strong>
                        <small>STORE</small>
                    </div>
                </div>

                <nav className="admin-nav">
                    {secciones.map((seccion) => (
                        <button
                            key={seccion.nombre}
                            className={
                                seccionActiva === seccion.nombre
                                    ? "admin-nav-btn activo"
                                    : "admin-nav-btn"
                            }
                            onClick={() => cambiarSeccion(seccion.nombre)}
                        >
                            {seccion.nombre}
                        </button>
                    ))}
                </nav>

                <button className="admin-perfil" title="Perfil administrador">
                    <UserRound size={19} />
                    <span>⌄</span>
                </button>
            </header>

            <div className="admin-layout">
                {/* MENU LATERAL */}
                <aside className="admin-sidebar">
                    {secciones.map((seccion) => {
                        const Icono = seccion.icono;

                        return (
                            <button
                                key={seccion.nombre}
                                className={
                                    seccionActiva === seccion.nombre
                                        ? "admin-sidebar-btn activo"
                                        : "admin-sidebar-btn"
                                }
                                onClick={() => cambiarSeccion(seccion.nombre)}
                            >
                                <Icono size={18} />
                                <span>{seccion.nombre}</span>
                            </button>
                        );
                    })}
                </aside>

                {/* CONTENIDO */}
                <main className="admin-main">
                    {seccionActiva === "Dashboard" && (
                        <Dashboard
                            onAgregarProducto={() => cambiarSeccion("Productos")}
                            onVerEstadisticas={() => cambiarSeccion("Estadísticas")}
                            onVerPromociones={() => cambiarSeccion("Promociones")}
                        />
                    )}

                    {seccionActiva === "Productos" && (
                        <ProductosAdmin />
                    )}

                    {seccionActiva === "Pedidos" && (
                        <PedidosAdmin />
                    )}

                    {seccionActiva === "Promociones" && (
                        <PromocionesAdmin />
                    )}

                    {seccionActiva === "Usuarios" && (
                        <UsuariosAdmin />
                    )}

                    {seccionActiva === "Estadísticas" && (
                        <EstadisticasAdmin />
                    )}
                </main>
            </div>

            {/* FOOTER DE BENEFICIOS */}
            <section className="admin-beneficios">
                <div>
                    <Truck />
                    <span>
                        <strong>Envíos a todo el país</strong>
                        <small>Rápido y seguro</small>
                    </span>
                </div>

                <div>
                    <CreditCard />
                    <span>
                        <strong>Hasta 12 cuotas sin interés</strong>
                        <small>Con tarjetas seleccionadas</small>
                    </span>
                </div>

                <div>
                    <ShieldCheck />
                    <span>
                        <strong>Compra segura</strong>
                        <small>Tus datos protegidos</small>
                    </span>
                </div>

                <div>
                    <RefreshCcw />
                    <span>
                        <strong>Cambios y devoluciones</strong>
                        <small>Sin complicaciones</small>
                    </span>
                </div>
            </section>

            <footer className="admin-footer">
                <div className="admin-footer-logo">
                    <strong>SNEAKERS</strong>
                    <small>Sneakers para cada historia</small>
                </div>

                <nav>
                    <span>Tienda</span>
                    <span>Sobre nosotros</span>
                    <span>Ayuda</span>
                    <span>Contacto</span>
                </nav>

                <small>© 2026 SNEAKERS. Todos los derechos reservados.</small>
            </footer>
        </div>
    );
}

/* DASHBOARD */

function Dashboard({
    onAgregarProducto,
    onVerEstadisticas,
    onVerPromociones,
}) {
    return (
        <div className="admin-dashboard">
            <h1>Dashboard Administrador</h1>

            <section className="admin-panel admin-resumen">
                <article className="admin-stat">
                    <span>Ventas Totales</span>
                    <strong>$350.000</strong>
                    <small>Resumen de hoy</small>
                </article>

                <article className="admin-stat">
                    <span>Productos más vendido</span>
                    <strong>Adidas Campus</strong>
                    <small>En tendencia</small>
                </article>

                <article className="admin-stat">
                    <span>Mejor comprador</span>
                    <strong>Juan Suárez</strong>
                    <small>Cliente destacado</small>
                </article>
            </section>

            <section className="admin-panel admin-acciones">
                <button
                    className="admin-btn admin-btn-rojo"
                    onClick={onAgregarProducto}
                >
                    <Plus size={16} />
                    Agregar producto
                </button>

                <button
                    className="admin-btn admin-btn-gris"
                    onClick={onVerEstadisticas}
                >
                    <ChartNoAxesColumn size={16} />
                    Ver estadísticas
                </button>
            </section>

            <section className="admin-panel admin-promos-dashboard">
                <div className="admin-panel-titulo">
                    <h2>Promociones Activas</h2>
                </div>

                <div className="admin-promo-linea">
                    <span>
                        Día del padre: 15% off en productos de la marca Adidas
                    </span>
                    <small>Válido hasta 30/06</small>
                </div>

                <div className="admin-promo-linea">
                    <span>2x1 en accesorios de hombre y mujer</span>
                    <small>Válido hasta 15/07</small>
                </div>

                <button
                    className="admin-btn admin-btn-rojo"
                    onClick={onVerPromociones}
                >
                    <Plus size={15} />
                    Nueva promoción
                </button>
            </section>
        </div>
    );
}


/* PRODUCTOS */


function ProductosAdmin() {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const [recargar, setRecargar] = useState(0);
    const [productoEditando, setProductoEditando] = useState(null);
    const [desactivandoId, setDesactivandoId] = useState(null);

    // Estados para administrar el stock
    const [stockProducto, setStockProducto] = useState(null);
    const [stockVariantes, setStockVariantes] = useState([]);
    const [stockCargando, setStockCargando] = useState(false);
    const [stockError, setStockError] = useState("");
    const [stockGuardando, setStockGuardando] = useState("");

    const [formulario, setFormulario] = useState({
    nombre: "",
    marca: "",
    precio: "",
    descripcion: "",
    imagen_url: "",
    deporte: "",
});

    useEffect(() => {
        let activo = true;

        async function cargarProductos() {
            try {
                setCargando(true);
                setError("");

                const respuesta = await fetch(
                    "http://localhost:3001/api/productos"
                );

                if (!respuesta.ok) {
                    throw new Error("No se pudieron cargar los productos.");
                }

                const datos = await respuesta.json();

                const listaProductos = Array.isArray(datos)
                    ? datos
                    : datos.productos || datos.data || [];

                const productosConStock = await Promise.all(
                    listaProductos.map(async (producto) => {
                        try {
                            const respuestaStock = await fetch(
                                `http://localhost:3001/api/productos/${producto.id}/stock`
                            );

                            if (!respuestaStock.ok) {
                                return { ...producto, stockTotal: 0 };
                            }

                            const datosStock = await respuestaStock.json();

                            const listaStock = Array.isArray(datosStock)
                                ? datosStock
                                : datosStock.stock || datosStock.data || [];

                            const stockTotal = listaStock.reduce(
                                (total, item) =>
                                    total + Number(item.cantidad || 0),
                                0
                            );

                            return { ...producto, stockTotal };
                        } catch {
                            return { ...producto, stockTotal: 0 };
                        }
                    })
                );

                if (activo) {
                    setProductos(productosConStock);
                }
            } catch (error) {
                if (activo) {
                    setError(error.message);
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarProductos();

        return () => {
            activo = false;
        };
    }, [recargar]);

    function actualizarCampo(e) {
        const { name, value } = e.target;

        setFormulario((anterior) => ({
            ...anterior,
            [name]: value,
        }));
    }


    function editarProducto(producto) {
    setProductoEditando(producto);

    setFormulario({
        nombre: producto.nombre || "",
        marca: producto.marca || "",
        precio: producto.precio ?? "",
        descripcion: producto.descripcion || "",
        imagen_url: producto.imagen_url || "",
        deporte: producto.deporte || "",
    });

    setError("");
    setMensaje("");
    setMostrarFormulario(true);
}
    async function guardarProducto(e) {
        e.preventDefault();

        setError("");
        setMensaje("");

        const token = localStorage.getItem("sneakers_token");

        if (!token) {
            setError("No se encontró la sesión. Volvé a iniciar sesión.");
            return;
        }

        try {
            setGuardando(true);


            const respuesta = await fetch(
                productoEditando
                    ? `http://localhost:3001/api/productos/${productoEditando.id}`
                    : "http://localhost:3001/api/productos",
                {
                    method: productoEditando ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                    nombre: formulario.nombre.trim(),
                    marca: formulario.marca.trim(),
                    precio: Number(formulario.precio),
                    descripcion: formulario.descripcion.trim(),
                    imagen_url: formulario.imagen_url.trim(),
                    deporte: formulario.deporte || null,
                }),
                }
            );


            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || "No se pudo crear el producto."
                );
            }


            setMensaje(
                productoEditando
                    ? "Producto actualizado correctamente."
                    : "Producto creado correctamente."
            );


            setFormulario({
                nombre: "",
                marca: "",
                precio: "",
                descripcion: "",
                imagen_url: "",
            });

            setProductoEditando(null);
            setMostrarFormulario(false);
            setRecargar((anterior) => anterior + 1);
        } catch (error) {
            setError(error.message);
        } finally {
            setGuardando(false);
        }
    }


    async function desactivarProducto(producto) {
        const confirmar = window.confirm(
            `¿Querés eliminar "${producto.nombre}" del catálogo?`
        );

        if (!confirmar) return;

        const token = localStorage.getItem("sneakers_token");

        if (!token) {
            setError("No se encontró la sesión. Volvé a iniciar sesión.");
            return;
        }

        setError("");
        setMensaje("");
        setDesactivandoId(producto.id);

        try {
            const respuesta = await fetch(
                `http://localhost:3001/api/productos/${producto.id}`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const datos = await respuesta.json().catch(() => ({}));

            if (!respuesta.ok) {
                throw new Error(
                    datos.mensaje ||
                    datos.error ||
                    "No se pudo eliminar el producto."
                );
            }

            // Lo quitamos de la tabla sin necesidad de recargar.
            setProductos((anteriores) =>
                anteriores.filter((item) => item.id !== producto.id)
            );

            setMensaje("Producto eliminado del catálogo correctamente.");
        } catch (error) {
            setError(error.message);
        } finally {
            setDesactivandoId(null);
        }
    }


    function cancelarFormulario() {
        setMostrarFormulario(false);
        setProductoEditando(null);
        setError("");
        setMensaje("");
    }

    async function abrirStock(producto) {
        setStockProducto(producto);
        setStockVariantes([]);
        setStockError("");
        setStockCargando(true);

        try {
            const respuesta = await fetch(
                `http://localhost:3001/api/productos/${producto.id}/stock`
            );
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || "No se pudo consultar el stock.");
            }

            const variantes = Array.isArray(datos)
                ? datos
                : datos.stock || datos.data || [];

            setStockVariantes(variantes);
        } catch (error) {
            setStockError(error.message);
        } finally {
            setStockCargando(false);
        }
    }

    function cambiarCantidadStock(index, cantidad) {
        setStockVariantes((variantes) =>
            variantes.map((variante, i) =>
                i === index ? { ...variante, cantidad } : variante
            )
        );
    }

    async function guardarStock(variante) {
        const token = localStorage.getItem("sneakers_token");
        const cantidad = Number(variante.cantidad);

        if (
            variante.cantidad === "" ||
            !Number.isInteger(cantidad) ||
            cantidad < 0
        ) {
            setStockError("Ingresá una cantidad entera válida, igual o mayor a cero.");
            return;
        }

        if (!token) {
            setStockError("No se encontró la sesión. Volvé a iniciar sesión.");
            return;
        }

        const clave = `${variante.talle}-${variante.color}`;
        setStockGuardando(clave);
        setStockError("");

        try {
            const respuesta = await fetch(
                `http://localhost:3001/api/productos/${stockProducto.id}/stock`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        talle: Number(variante.talle),
                        color: variante.color,
                        cantidad,
                    }),
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.mensaje || datos.error || "No se pudo actualizar el stock."
                );
            }

            setStockVariantes((variantes) =>
                variantes.map((item) =>
                    item.talle === variante.talle && item.color === variante.color
                        ? { ...item, cantidad }
                        : item
                )
            );

            setMensaje("Stock actualizado correctamente.");
            setRecargar((anterior) => anterior + 1);
        } catch (error) {
            setStockError(error.message);
        } finally {
            setStockGuardando("");
        }
    }

    const productosFiltrados = productos.filter((producto) => {
        const texto = busqueda.toLowerCase();

        return (
            producto.nombre?.toLowerCase().includes(texto) ||
            producto.marca?.toLowerCase().includes(texto)
        );
    });

    const formatoPrecio = (precio) =>
        Number(precio || 0).toLocaleString("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0,
        });

    return (
        <section className="admin-seccion">
            <div className="admin-seccion-header">
                <h1>Productos</h1>

                {!mostrarFormulario && (
                    <button
                        className="admin-btn admin-btn-rojo"
                        onClick={() => {
                            setProductoEditando(null);

                            setFormulario({
                            nombre: "",
                            marca: "",
                            precio: "",
                            descripcion: "",
                            imagen_url: "",
                            deporte: "",
                        });

                            setMensaje("");
                            setError("");
                            setMostrarFormulario(true);
                        }}
                    >
                        <Plus size={16} />
                        Nuevo producto
                    </button>
                )}
            </div>

            {mensaje && (
                <p className="admin-mensaje admin-exito">
                    {mensaje}
                </p>
            )}

            {error && (
                <p className="admin-mensaje admin-error">
                    {error}
                </p>
            )}

            {mostrarFormulario ? (
                <div className="admin-panel admin-formulario-producto">

                    <h2>
                        {productoEditando ? "Editar producto" : "Agregar nuevo producto"}
                    </h2>


                    <form onSubmit={guardarProducto}>
                        <div className="admin-form-grid">
                            <label>
                                Nombre del producto *
                                <input
                                    name="nombre"
                                    value={formulario.nombre}
                                    onChange={actualizarCampo}
                                    maxLength={120}
                                    required
                                    placeholder="Ej. Air Max 90"
                                />
                            </label>

                            <label>
                                Marca *
                                <input
                                    name="marca"
                                    value={formulario.marca}
                                    onChange={actualizarCampo}
                                    maxLength={80}
                                    required
                                    placeholder="Ej. Nike"
                                />
                            </label>

                            <label>
                                Precio *
                                <input
                                    name="precio"
                                    type="number"
                                    value={formulario.precio}
                                    onChange={actualizarCampo}
                                    min="0"
                                    step="0.01"
                                    required
                                    placeholder="Ej. 150000"
                                />
                            </label>

                            <label>
                                URL de la imagen
                                <input
                                    name="imagen_url"
                                    type="url"
                                    value={formulario.imagen_url}
                                    onChange={actualizarCampo}
                                    placeholder="https://..."
                                />
                            </label>

                            <label className="admin-form-descripcion">
                              <label>
                                  Deporte / categoría
                                  <select
                                      name="deporte"
                                      value={formulario.deporte}
                                      onChange={actualizarCampo}
                                  >
                                      <option value="">Sin categoría (producto urbano)</option>
                                      <option value="Básquet">Básquet</option>
                                      <option value="Fútbol">Fútbol</option>
                                      <option value="Gym">Gym</option>
                                      <option value="Ping Pong">Ping Pong</option>
                                      <option value="Ciclismo">Ciclismo</option>
                                      <option value="Tenis">Tenis</option>
                                      <option value="Boxeo">Boxeo</option>
                                      <option value="Rugby">Rugby</option>
                                      <option value="Handball">Handball</option>
                                      <option value="Hockey">Hockey</option>
                                      <option value="Golf">Golf</option>
                                      <option value="Running">Running</option>
                                      <option value="Vóley">Vóley</option>
                                      <option value="Pádel">Pádel</option>
                                  </select>
                              </label>
                                Descripción
                                <textarea
                                    name="descripcion"
                                    value={formulario.descripcion}
                                    onChange={actualizarCampo}
                                    rows={4}
                                    placeholder="Descripción del producto..."
                                />
                            </label>
                        </div>

                        <p className="admin-form-ayuda">
                            Los campos marcados con * son obligatorios.
                        </p>

                        <div className="admin-form-acciones">
                            <button
                                type="button"
                                className="admin-btn admin-btn-gris"
                                onClick={cancelarFormulario}
                                disabled={guardando}
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="admin-btn admin-btn-rojo"
                                disabled={guardando}
                            >

                                {guardando
                                    ? "Guardando..."
                                    : productoEditando
                                        ? "Guardar cambios"
                                        : "Guardar producto"}
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <>
                    {stockProducto && (
                        <div className="admin-panel admin-stock-panel">
                            <div className="admin-stock-header">
                                <div>
                                    <h2>Administrar stock</h2>
                                    <p>{stockProducto.nombre}</p>
                                </div>

                                <button
                                    type="button"
                                    className="admin-btn admin-btn-gris"
                                    onClick={() => {
                                        setStockProducto(null);
                                        setStockVariantes([]);
                                        setStockError("");
                                    }}
                                >
                                    Cerrar
                                </button>
                            </div>

                            {stockCargando && (
                                <p className="admin-mensaje">Cargando stock...</p>
                            )}

                            {stockError && (
                                <p className="admin-mensaje admin-error">{stockError}</p>
                            )}

                            {!stockCargando && stockVariantes.length === 0 && !stockError && (
                                <p>Este producto todavía no tiene variantes de stock cargadas.</p>
                            )}

                            {!stockCargando && stockVariantes.length > 0 && (
                                <div className="admin-tabla-scroll">
                                    <table className="admin-tabla-stock">
                                        <thead>
                                            <tr>
                                                <th>Talle</th>
                                                <th>Color</th>
                                                <th>Stock disponible</th>
                                                <th>Acción</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {stockVariantes.map((variante, index) => {
                                                const clave = `${variante.talle}-${variante.color}`;

                                                return (
                                                    <tr key={clave}>
                                                        <td>{variante.talle}</td>
                                                        <td>
                                                            <span
                                                                className="admin-stock-muestra"
                                                                style={{
                                                                    backgroundColor: variante.codigo_hex || "#ccc",
                                                                    display: "inline-block",
                                                                    marginRight: "8px",
                                                                    verticalAlign: "middle",
                                                                }}
                                                            />
                                                            {variante.color}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                step="1"
                                                                value={variante.cantidad}
                                                                onChange={(e) =>
                                                                    cambiarCantidadStock(index, e.target.value)
                                                                }
                                                                className="admin-stock-input"
                                                            />
                                                        </td>
                                                        <td>
                                                            <button
                                                                type="button"
                                                                className="admin-btn admin-btn-gris"
                                                                disabled={stockGuardando === clave}
                                                                onClick={() => guardarStock(variante)}
                                                            >
                                                                {stockGuardando === clave
                                                                    ? "Guardando..."
                                                                    : "Guardar"}
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="admin-panel admin-tabla">
                        <div className="admin-filtros">
                            <input
                                type="text"
                                placeholder="Buscar productos..."
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />
                        </div>

                        {cargando && (
                            <p className="admin-mensaje">
                                Cargando productos...
                            </p>
                        )}

                        {!cargando && !error && (
                            <div className="admin-tabla-scroll">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Img</th>
                                            <th>Nombre</th>
                                            <th>Marca</th>
                                            <th>Deporte</th>
                                            <th>Precio</th>
                                            <th>Stock</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {productosFiltrados.length === 0 ? (
                                            <tr>
                                                <td colSpan="6">
                                                    No se encontraron productos.
                                                </td>
                                            </tr>
                                        ) : (
                                            productosFiltrados.map((producto) => (
                                                <tr key={producto.id}>
                                                    <td>
                                                        <div className="admin-producto-img">
                                                            {producto.imagen_url ? (
                                                                <img
                                                                    src={producto.imagen_url}
                                                                    alt={producto.nombre}
                                                                />
                                                            ) : (
                                                                <Package size={18} />
                                                            )}
                                                        </div>
                                                    </td>

                                                    <td>{producto.nombre}</td>
                                                    <td>{producto.marca || "-"}</td>
                                                    <td>{producto.deporte || "Sin categoría"}</td>
                                                    <td>{formatoPrecio(producto.precio)}</td>
                                                    <td>{producto.stockTotal}</td>

                                                    <td>
                                                        <div className="admin-acciones-producto">
                                                            <button
                                                                type="button"
                                                                className="admin-btn admin-btn-gris"
                                                                onClick={() => editarProducto(producto)}
                                                            >
                                                                Editar
                                                            </button>

                                                            <button
                                                                type="button"
                                                                className="admin-btn admin-btn-gris"
                                                                onClick={() => abrirStock(producto)}
                                                            >
                                                                Stock
                                                            </button>

                                                            <button
                                                                type="button"
                                                                className="admin-btn admin-btn-eliminar"
                                                                disabled={desactivandoId === producto.id}
                                                                onClick={() => desactivarProducto(producto)}
                                                            >
                                                                <Trash2 size={14} />
                                                                {desactivandoId === producto.id
                                                                    ? "Eliminando..."
                                                                    : "Eliminar"}
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div className="admin-paginacion">
                            <span>
                                Mostrando {productosFiltrados.length} de{" "}
                                {productos.length} productos
                            </span>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}


function PedidosAdmin() {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [actualizandoId, setActualizandoId] = useState(null);

    async function cargarPedidos() {
        try {
            setCargando(true);
            setError("");

            const token = localStorage.getItem("sneakers_token");

            const respuesta = await fetch(
                "http://localhost:3001/api/pedidos/admin",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || "No se pudieron cargar los pedidos."
                );
            }

            setPedidos(datos.pedidos || []);
        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarPedidos();
    }, []);

    async function cambiarEstado(pedidoId, nuevoEstado) {
        const token = localStorage.getItem("sneakers_token");

        try {
            setActualizandoId(pedidoId);
            setError("");
            setMensaje("");

            const respuesta = await fetch(
                `http://localhost:3001/api/pedidos/${pedidoId}/estado`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        estado: nuevoEstado
                    })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.error || "No se pudo actualizar el estado."
                );
            }

            setPedidos((anteriores) =>
                anteriores.map((pedido) =>
                    pedido.id === pedidoId
                        ? { ...pedido, estado: nuevoEstado }
                        : pedido
                )
            );

            setMensaje(`Pedido #${pedidoId} actualizado correctamente.`);
        } catch (error) {
            setError(error.message);
        } finally {
            setActualizandoId(null);
        }
    }

    const estados = [
        { valor: "pendiente", texto: "Pendiente" },
        { valor: "en_preparacion", texto: "En preparación" },
        { valor: "enviado", texto: "En camino" },
        { valor: "entregado", texto: "Entregado" },
        { valor: "cancelado", texto: "Cancelado" }
    ];

    const formatoPrecio = (precio) =>
        Number(precio || 0).toLocaleString("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        });

    return (
        <section className="admin-seccion">
            <div className="admin-seccion-header">
                <h1>Pedidos</h1>

                <button
                    className="admin-btn admin-btn-gris"
                    onClick={cargarPedidos}
                    disabled={cargando}
                >
                    Actualizar lista
                </button>
            </div>

            {mensaje && (
                <p className="admin-mensaje admin-exito">
                    {mensaje}
                </p>
            )}

            {error && (
                <p className="admin-mensaje admin-error">
                    {error}
                </p>
            )}

            {cargando ? (
                <p className="admin-mensaje">Cargando pedidos...</p>
            ) : pedidos.length === 0 ? (
                <div className="admin-panel">
                    <p>No hay pedidos registrados.</p>
                </div>
            ) : (
                <div className="admin-pedidos-lista">
                    {pedidos.map((pedido) => (
                        <article
                            className="admin-panel admin-pedido-card"
                            key={pedido.id}
                        >
                            <div className="admin-pedido-header">
                                <div>
                                    <h2>Pedido #{pedido.id}</h2>
                                    <p>
                                        Usuario ID: {pedido.usuario_id}
                                    </p>
                                    <p>
                                        Fecha:{" "}
                                        {new Date(
                                            pedido.fecha_pedido
                                        ).toLocaleDateString("es-AR")}
                                    </p>
                                </div>

                                <strong>
                                    {formatoPrecio(pedido.total)}
                                </strong>
                            </div>

                            <div className="admin-pedido-productos">
                                <h3>Productos</h3>

                                {pedido.productos.map((producto) => (
                                    <div
                                        className="admin-pedido-producto"
                                        key={producto.id}
                                    >
                                        <span>
                                            {producto.nombre_producto}
                                            {" · "}
                                            {producto.marca}
                                        </span>

                                        <span>
                                            Talle {producto.talle}
                                            {" · "}
                                            {producto.color}
                                            {" · "}
                                            Cantidad: {producto.cantidad}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="admin-pedido-estado">
                                <label>
                                    Estado del pedido
                                    <select
                                        value={pedido.estado}
                                        disabled={actualizandoId === pedido.id}
                                        onChange={(e) =>
                                            cambiarEstado(
                                                pedido.id,
                                                e.target.value
                                            )
                                        }
                                    >
                                        {estados.map((estado) => (
                                            <option
                                                key={estado.valor}
                                                value={estado.valor}
                                            >
                                                {estado.texto}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                {actualizandoId === pedido.id && (
                                    <small>Actualizando estado...</small>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}


/* PROMOCIONES */

function PromocionesAdmin() {
    return (
        <section className="admin-seccion">
            <div className="admin-seccion-header">
                <h1>Promociones</h1>
                <button className="admin-btn admin-btn-rojo">
                    <Plus size={16} />
                    Crear cupón
                </button>
            </div>

            <section className="admin-panel admin-resumen admin-resumen-3">
                <article className="admin-stat">
                    <span>Ventas con promo (30 días)</span>
                    <strong>$1.500.000</strong>
                    <small>+15% vs. mes anterior</small>
                </article>

                <article className="admin-stat">
                    <span>Promos activas</span>
                    <strong>6</strong>
                    <small>2 próximas a vencer</small>
                </article>

                <article className="admin-stat">
                    <span>Ticket medio promo</span>
                    <strong>$45.000</strong>
                    <small>Top: 2x1 en accesorios</small>
                </article>
            </section>

            <div className="admin-panel admin-tabla">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Nombre de promoción</th>
                            <th>Tipo</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {[
                            ["Nike Jordan Dunk", "Pack", "Activa"],
                            ["Día del padre", "Descuento", "Finalizada"],
                            ["Nike Campus", "Descuento", "Programada"],
                            ["En curso", "Pack", "Activa"],
                        ].map((promo, index) => (
                            <tr key={index}>
                                <td>0{index + 1}</td>
                                <td>{promo[0]}</td>
                                <td>{promo[1]}</td>
                                <td>{promo[2]}</td>
                                <td>
                                    <button className="admin-btn admin-btn-gris">
                                        Editar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

/* USUARIOS */

function UsuariosAdmin() {
    return (
        <section className="admin-seccion">
            <div className="admin-seccion-header">
                <h1>Usuarios</h1>
                <button className="admin-btn admin-btn-rojo">
                    Exportar
                </button>
            </div>

            <div className="admin-panel admin-tabla">
                <div className="admin-filtros">
                    <button className="admin-btn admin-btn-gris">Todos</button>
                    <button className="admin-btn admin-btn-gris">Suspendidos</button>
                    <button className="admin-btn admin-btn-gris">Estado</button>
                    <input placeholder="Buscar nombre o email..." />
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Usuario</th>
                            <th>Email</th>
                            <th>Pedidos</th>
                            <th>Gasto total</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {[
                            ["Maria.p", "maria@gmail.com", "15", "$180.000"],
                            ["Juan.s", "juan@gmail.com", "8", "$120.000"],
                            ["Lucia.r", "lucia@gmail.com", "5", "$90.000"],
                            ["Pedro.m", "pedro@gmail.com", "3", "$65.000"],
                        ].map((usuario) => (
                            <tr key={usuario[1]}>
                                {usuario.map((dato) => (
                                    <td key={dato}>{dato}</td>
                                ))}
                                <td>
                                    <button className="admin-btn admin-btn-gris">
                                        Ver
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

/* ESTADÍSTICAS */

function EstadisticasAdmin() {
    return (
        <section className="admin-seccion">
            <div className="admin-seccion-header">
                <h1>Estadísticas</h1>

                <button className="admin-btn admin-btn-rojo">
                    Exportar
                </button>
            </div>

            <div className="admin-panel admin-filtros">
                <button className="admin-btn admin-btn-gris">
                    Todas las tiendas
                </button>
                <button className="admin-btn admin-btn-gris">
                    Últimos 30 días
                </button>
                <button className="admin-btn admin-btn-gris">
                    Promos vs. sin promo
                </button>
            </div>

            <section className="admin-resumen">
                <article className="admin-stat">
                    <span>Ventas totales</span>
                    <strong>$5.570.000</strong>
                    <small>+7% vs. período anterior</small>
                </article>

                <article className="admin-stat">
                    <span>Pedidos</span>
                    <strong>512</strong>
                    <small>-3% vs. período anterior</small>
                </article>

                <article className="admin-stat">
                    <span>Ticket medio</span>
                    <strong>$42.000</strong>
                    <small>+2% vs. período anterior</small>
                </article>

                <article className="admin-stat">
                    <span>Uso de cupones</span>
                    <strong>76</strong>
                    <small>23% de pedidos</small>
                </article>
            </section>

            <div className="admin-panel admin-grafico">
                <h2>Ingresos diarios</h2>
                <div className="admin-grafico-barras">
                    {[35, 55, 42, 75, 60, 90, 70, 48, 80, 65, 95, 72].map(
                        (altura, index) => (
                            <div
                                key={index}
                                style={{ height: `${altura}%` }}
                                title={`Día ${index + 1}`}
                            />
                        )
                    )}
                </div>
            </div>
        </section>
    );
}

export default Administracion;