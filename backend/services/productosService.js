
const pool = require("../db/database");

// Obtener productos activos con filtros opcionales
async function obtenerProductos(filtros = {}) {
    const { buscar, marca, talle, deporte } = filtros;

    const condiciones = ["p.activo = TRUE"];
    const valores = [];

    if (buscar) {
        valores.push(`%${buscar}%`);
        condiciones.push(
            `(p.nombre ILIKE $${valores.length} OR p.marca ILIKE $${valores.length})`
        );
    }

    if (marca) {
        valores.push(marca);
        condiciones.push(`p.marca ILIKE $${valores.length}`);
    }

    if (talle !== undefined) {
        valores.push(talle);
        condiciones.push(`
            EXISTS (
                SELECT 1
                FROM stock_productos sp
                JOIN talles t ON t.id = sp.talle_id
                WHERE sp.producto_id = p.id
                  AND t.numero = $${valores.length}
                  AND sp.cantidad > 0
            )
        `);
    }

    if (deporte) {
        valores.push(deporte);
        condiciones.push(`p.deporte ILIKE $${valores.length}`);
    }

    const consulta = `
        SELECT
            p.id,
            p.nombre,
            p.marca,
            p.descripcion,
            p.precio,
            p.imagen_url,
            p.deporte
        FROM productos p
        WHERE ${condiciones.join(" AND ")}
        ORDER BY p.id
    `;

    const resultado = await pool.query(consulta, valores);
    return resultado.rows;
}

// Obtener detalle de un producto activo
async function obtenerProductoPorId(id) {
    const resultado = await pool.query(
        `SELECT
            id, nombre, marca, descripcion,
            precio, imagen_url, deporte
         FROM productos
         WHERE id = $1 AND activo = TRUE`,
        [id]
    );

    return resultado.rows[0] || null;
}

// Crear un producto
async function crearProducto(producto) {
    const { nombre, marca, descripcion, precio, imagen_url, deporte } = producto;

    const resultado = await pool.query(
        `INSERT INTO productos
            (nombre, marca, descripcion, precio, imagen_url, deporte)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [nombre, marca, descripcion || null, precio, imagen_url || null, deporte || null]
    );

    return resultado.rows[0];
}

// Editar un producto activo
async function editarProducto(id, producto) {
    const { nombre, marca, descripcion, precio, imagen_url, deporte } = producto;

    const resultado = await pool.query(
        `UPDATE productos
         SET nombre = $1,
             marca = $2,
             descripcion = $3,
             precio = $4,
             imagen_url = $5,
             deporte = $6
         WHERE id = $7 AND activo = TRUE
         RETURNING *`,
        [nombre, marca, descripcion || null, precio, imagen_url || null, deporte || null, id]
    );

    return resultado.rows[0] || null;
}

// Desactivar un producto sin eliminarlo
async function desactivarProducto(id) {
    const resultado = await pool.query(
        `UPDATE productos
         SET activo = FALSE
         WHERE id = $1 AND activo = TRUE
         RETURNING id, nombre, activo`,
        [id]
    );

    return resultado.rows[0] || null;
}

// Obtener stock de un producto por talle y color
async function obtenerStockPorProducto(id) {
    const resultado = await pool.query(
        `SELECT
            t.numero AS talle,
            c.nombre AS color,
            c.codigo_hex,
            sp.cantidad
         FROM stock_productos sp
         JOIN talles t ON t.id = sp.talle_id
         JOIN colores c ON c.id = sp.color_id
         WHERE sp.producto_id = $1
         ORDER BY t.numero, c.nombre`,
        [id]
    );

    return resultado.rows;
}

// Actualizar stock de un producto por talle y color
async function actualizarStock(id, talle, color, cantidad) {
    const resultado = await pool.query(
        `INSERT INTO stock_productos
            (producto_id, talle_id, color_id, cantidad)
         SELECT p.id, t.id, c.id, $4
         FROM productos p
         CROSS JOIN talles t
         CROSS JOIN colores c
         WHERE p.id = $1
           AND p.activo = TRUE
           AND t.numero = $2
           AND c.nombre = $3
         ON CONFLICT (producto_id, talle_id, color_id)
         DO UPDATE SET cantidad = EXCLUDED.cantidad
         RETURNING producto_id, talle_id, color_id, cantidad`,
        [id, talle, color, cantidad]
    );

    return resultado.rows[0] || null;
}

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    obtenerStockPorProducto,
    actualizarStock,
    crearProducto,
    editarProducto,
    desactivarProducto
};
