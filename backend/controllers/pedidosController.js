
const pool = require("../db/database");

// ==========================================
// CONSULTAR MIS COMPRAS
// ==========================================

async function listarMisPedidos(req, res) {
    try {
        const usuarioId = req.usuario.id;

        const consulta = `
            SELECT
                p.id,
                p.fecha_pedido,
                p.estado,
                p.total,
                COALESCE(
                    json_agg(
                        json_build_object(
                            'id', pd.id,
                            'producto_id', pd.producto_id,
                            'nombre_producto', pd.nombre_producto,
                            'marca', pd.marca,
                            'imagen_url', pd.imagen_url,
                            'talle', pd.talle,
                            'color', pd.color,
                            'cantidad', pd.cantidad,
                            'precio_unitario', pd.precio_unitario,
                            'subtotal', pd.subtotal
                        )
                    ) FILTER (WHERE pd.id IS NOT NULL),
                    '[]'::json
                ) AS productos
            FROM pedidos p
            LEFT JOIN pedido_detalles pd
                ON pd.pedido_id = p.id
            WHERE p.usuario_id = $1
            GROUP BY
                p.id,
                p.fecha_pedido,
                p.estado,
                p.total
            ORDER BY p.fecha_pedido DESC;
        `;

        const resultado = await pool.query(consulta, [usuarioId]);

        return res.status(200).json({
            pedidos: resultado.rows
        });
    } catch (error) {
        console.error("Error al listar pedidos:", error);

        return res.status(500).json({
            error: "No se pudieron cargar tus pedidos"
        });
    }
}


// ==========================================
// CONFIRMAR COMPRA
// ==========================================

async function confirmarCompra(req, res) {
    const usuarioId = req.usuario.id;
    const productosCarrito = req.body.productos;

    if (!Array.isArray(productosCarrito) || productosCarrito.length === 0) {
        return res.status(400).json({
            error: "El carrito está vacío"
        });
    }

    if (productosCarrito.length > 100) {
        return res.status(400).json({
            error: "El carrito contiene demasiados productos"
        });
    }

    // Validar y combinar variantes repetidas
    const variantes = new Map();

    for (const item of productosCarrito) {
        const productoId = Number(item.id);
        const talle = Number(item.talle);
        const color = String(item.color || "").trim();
        const cantidad = Number(item.cantidad);

        if (
            !Number.isSafeInteger(productoId) ||
            productoId <= 0 ||
            !Number.isFinite(talle) ||
            talle <= 0 ||
            !color ||
            !Number.isSafeInteger(cantidad) ||
            cantidad <= 0
        ) {
            return res.status(400).json({
                error: "Hay productos con datos inválidos en el carrito"
            });
        }

        const clave = `${productoId}-${talle}-${color.toLowerCase()}`;

        if (variantes.has(clave)) {
            variantes.get(clave).cantidad += cantidad;
        } else {
            variantes.set(clave, {
                productoId,
                talle,
                color,
                cantidad
            });
        }
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const detalles = [];
        let totalCentavos = 0;

        // Orden estable de bloqueo para reducir riesgo de deadlocks
        const variantesOrdenadas = [...variantes.values()].sort(
            (a, b) =>
                a.productoId - b.productoId ||
                a.talle - b.talle ||
                a.color.localeCompare(b.color)
        );

        // Validar producto, variante y bloquear stock
        for (const variante of variantesOrdenadas) {
            const consultaStock = `
                SELECT
                    sp.id AS stock_producto_id,
                    sp.cantidad AS stock_disponible,
                    p.id AS producto_id,
                    p.nombre,
                    p.marca,
                    p.precio,
                    p.imagen_url,
                    t.numero AS talle,
                    c.nombre AS color
                FROM stock_productos sp
                JOIN productos p
                    ON p.id = sp.producto_id
                JOIN talles t
                    ON t.id = sp.talle_id
                JOIN colores c
                    ON c.id = sp.color_id
                WHERE p.id = $1
                  AND p.activo = TRUE
                  AND t.numero = $2
                  AND LOWER(c.nombre) = LOWER($3)
                FOR UPDATE OF sp;
            `;

            const resultadoStock = await client.query(
                consultaStock,
                [
                    variante.productoId,
                    variante.talle,
                    variante.color
                ]
            );

            if (resultadoStock.rows.length === 0) {
                const error = new Error(
                    `El producto ID ${variante.productoId}, talle ${variante.talle} y color ${variante.color} no está disponible`
                );
                error.status = 400;
                throw error;
            }

            const stock = resultadoStock.rows[0];

            if (stock.stock_disponible < variante.cantidad) {
                const error = new Error(
                    `Stock insuficiente para ${stock.nombre}, talle ${stock.talle}, color ${stock.color}. Disponible: ${stock.stock_disponible}`
                );
                error.status = 409;
                throw error;
            }

            const precio = Number(stock.precio);
            const precioCentavos = Math.round(precio * 100);
            const subtotalCentavos =
                precioCentavos * variante.cantidad;

            totalCentavos += subtotalCentavos;

            detalles.push({
                stock_producto_id: stock.stock_producto_id,
                producto_id: stock.producto_id,
                nombre_producto: stock.nombre,
                marca: stock.marca,
                imagen_url: stock.imagen_url,
                talle: String(stock.talle),
                color: stock.color,
                cantidad: variante.cantidad,
                precio_unitario: (precioCentavos / 100).toFixed(2),
                subtotal: (subtotalCentavos / 100).toFixed(2)
            });
        }

        const total = (totalCentavos / 100).toFixed(2);

        // Crear pedido
        const resultadoPedido = await client.query(
            `INSERT INTO pedidos (usuario_id, total)
             VALUES ($1, $2)
             RETURNING id, fecha_pedido, estado, total`,
            [usuarioId, total]
        );

        const pedido = resultadoPedido.rows[0];

        // Registrar detalles y descontar stock
        for (const detalle of detalles) {
            await client.query(
                `INSERT INTO pedido_detalles (
                    pedido_id,
                    producto_id,
                    stock_producto_id,
                    nombre_producto,
                    marca,
                    imagen_url,
                    talle,
                    color,
                    cantidad,
                    precio_unitario,
                    subtotal
                )
                VALUES (
                    $1, $2, $3, $4, $5, $6,
                    $7, $8, $9, $10, $11
                )`,
                [
                    pedido.id,
                    detalle.producto_id,
                    detalle.stock_producto_id,
                    detalle.nombre_producto,
                    detalle.marca,
                    detalle.imagen_url,
                    detalle.talle,
                    detalle.color,
                    detalle.cantidad,
                    detalle.precio_unitario,
                    detalle.subtotal
                ]
            );

            const descuento = await client.query(
                `UPDATE stock_productos
                 SET cantidad = cantidad - $1
                 WHERE id = $2
                   AND cantidad >= $1
                 RETURNING cantidad`,
                [
                    detalle.cantidad,
                    detalle.stock_producto_id
                ]
            );

            if (descuento.rows.length === 0) {
                const error = new Error(
                    `No se pudo descontar el stock de ${detalle.nombre_producto}`
                );
                error.status = 409;
                throw error;
            }
        }

        await client.query("COMMIT");

        return res.status(201).json({
            mensaje: "Compra realizada correctamente",
            pedido: {
                ...pedido,
                total,
                productos: detalles
            }
        });
    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Error al confirmar compra:", error);

        return res.status(error.status || 500).json({
            error: error.status
                ? error.message
                : "No se pudo completar la compra"
        });
    } finally {
        client.release();
    }
}


// ==========================================
// CONSULTAR TODOS LOS PEDIDOS (ADMIN)
// ==========================================

async function listarTodosLosPedidos(req, res) {
    try {
        const consulta = `
            SELECT
                p.id,
                p.usuario_id,
                p.fecha_pedido,
                p.estado,
                p.total,
                COALESCE(
                    json_agg(
                        json_build_object(
                            'id', pd.id,
                            'producto_id', pd.producto_id,
                            'nombre_producto', pd.nombre_producto,
                            'marca', pd.marca,
                            'imagen_url', pd.imagen_url,
                            'talle', pd.talle,
                            'color', pd.color,
                            'cantidad', pd.cantidad,
                            'precio_unitario', pd.precio_unitario,
                            'subtotal', pd.subtotal
                        )
                    ) FILTER (WHERE pd.id IS NOT NULL),
                    '[]'::json
                ) AS productos
            FROM pedidos p
            LEFT JOIN pedido_detalles pd
                ON pd.pedido_id = p.id
            GROUP BY
                p.id,
                p.usuario_id,
                p.fecha_pedido,
                p.estado,
                p.total
            ORDER BY p.fecha_pedido DESC;
        `;

        const resultado = await pool.query(consulta);

        return res.status(200).json({
            pedidos: resultado.rows
        });
    } catch (error) {
        console.error("Error al listar todos los pedidos:", error);

        return res.status(500).json({
            error: "No se pudieron cargar los pedidos"
        });
    }
}


// ==========================================
// ACTUALIZAR ESTADO DE PEDIDO (ADMIN)
// ==========================================

async function actualizarEstadoPedido(req, res) {
    try {
        const pedidoId = Number(req.params.id);
        const estado = String(req.body.estado || "").trim();

        const estadosPermitidos = [
            "pendiente",
            "en_preparacion",
            "enviado",
            "entregado",
            "cancelado"
        ];

        if (!Number.isSafeInteger(pedidoId) || pedidoId <= 0) {
            return res.status(400).json({
                error: "El número de pedido no es válido"
            });
        }

        if (!estadosPermitidos.includes(estado)) {
            return res.status(400).json({
                error: "El estado seleccionado no es válido"
            });
        }

        const resultado = await pool.query(
            `UPDATE pedidos
             SET estado = $1
             WHERE id = $2
             RETURNING id, estado`,
            [estado, pedidoId]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                error: "No se encontró el pedido"
            });
        }

        return res.status(200).json({
            mensaje: "Estado del pedido actualizado correctamente",
            pedido: resultado.rows[0]
        });
    } catch (error) {
        console.error("Error al actualizar estado del pedido:", error);

        return res.status(500).json({
            error: "No se pudo actualizar el estado del pedido"
        });
    }
}


module.exports = {
    listarMisPedidos,
    confirmarCompra,
    listarTodosLosPedidos,
    actualizarEstadoPedido
};
