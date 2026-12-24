const API_URL = "http://localhost:3001/api/productos";

export async function obtenerProductos(filtros = {}) {
    const parametros = new URLSearchParams();
    for (const campo of ["buscar", "marca", "talle", "deporte", "genero"]) {
        if (filtros[campo]) parametros.append(campo, filtros[campo]);
    }
    const query = parametros.toString();
    const respuesta = await fetch(query ? `${API_URL}?${query}` : API_URL);
    if (!respuesta.ok) throw new Error("No se pudieron obtener los productos");
    return respuesta.json();
}

export async function obtenerProductoPorId(id) {
    const respuesta = await fetch(`${API_URL}/${id}`);
    if (!respuesta.ok) throw new Error("No se pudo obtener el producto");
    return respuesta.json();
}

export async function obtenerStockProducto(id) {
    const respuesta = await fetch(`${API_URL}/${id}/stock`);
    if (!respuesta.ok) throw new Error("No se pudo obtener el stock del producto");
    const datos = await respuesta.json();
    return datos.stock;
}
