
const API_URL = "http://localhost:3001/api/productos";

// Obtener productos con filtros opcionales
export async function obtenerProductos(filtros = {}) {
    try {
        const parametros = new URLSearchParams();

        if (filtros.buscar) {
            parametros.append("buscar", filtros.buscar);
        }

        if (filtros.marca) {
            parametros.append("marca", filtros.marca);
        }

        if (filtros.talle) {
            parametros.append("talle", filtros.talle);
        }

        if (filtros.deporte) {
            parametros.append("deporte", filtros.deporte);
        }

        const query = parametros.toString();
        const url = query ? `${API_URL}?${query}` : API_URL;

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los productos");
        }

        return await respuesta.json();
    } catch (error) {
        console.error("Error al obtener productos:", error);
        throw error;
    }
}

// Obtener el detalle de un producto
export async function obtenerProductoPorId(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener el producto");
        }

        return await respuesta.json();
    } catch (error) {
        console.error("Error al obtener el producto:", error);
        throw error;
    }
}

// Obtener el stock de un producto por talle y color
export async function obtenerStockProducto(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}/stock`);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener el stock del producto");
        }

        const datos = await respuesta.json();

        return datos.stock;
    } catch (error) {
        console.error("Error al obtener el stock:", error);
        throw error;
    }
}
