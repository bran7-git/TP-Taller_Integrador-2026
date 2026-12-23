
const productosService = require("../services/productosService");

// Listar y buscar productos
async function listarProductos(req, res) {
    try {
        const filtros = {};

        if (req.query.buscar) {
            filtros.buscar = String(req.query.buscar);
        }

        if (req.query.marca) {
            filtros.marca = String(req.query.marca);
        }
        if (req.query.deporte) {
            filtros.deporte = String(req.query.deporte);
        }
        if (req.query.talle !== undefined) {
            const talle = Number(req.query.talle);

            if (!Number.isFinite(talle) || talle <= 0) {
                return res.status(400).json({
                    error: "El talle ingresado no es válido"
                });
            }

            filtros.talle = talle;
        }

        const productos =
            await productosService.obtenerProductos(filtros);

        res.json(productos);
    } catch (error) {
        console.error("Error al listar productos:", error.message);
        res.status(500).json({
            error: "No se pudieron obtener los productos"
        });
    }
}

// Obtener detalle de un producto activo
async function detalleProducto(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "ID de producto inválido"
            });
        }

        const producto =
            await productosService.obtenerProductoPorId(id);

        if (!producto) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        res.json(producto);
    } catch (error) {
        console.error("Error al consultar producto:", error.message);
        res.status(500).json({
            error: "No se pudo obtener el producto"
        });
    }
}

// Consultar stock por talle y color
async function consultarStock(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "ID de producto inválido"
            });
        }

        const producto =
            await productosService.obtenerProductoPorId(id);

        if (!producto) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        const stock =
            await productosService.obtenerStockPorProducto(id);

        res.json({
            producto_id: id,
            nombre: producto.nombre,
            stock
        });
    } catch (error) {
        console.error("Error al consultar stock:", error.message);
        res.status(500).json({
            error: "No se pudo consultar el stock"
        });
    }
}

// Actualizar stock por talle y color
async function modificarStock(req, res) {
    try {
        const id = Number(req.params.id);
        const talle = Number(req.body.talle);
        const color = String(req.body.color || "").trim();
        const cantidad = req.body.cantidad;

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "ID de producto inválido"
            });
        }

        if (!Number.isFinite(talle) || talle <= 0) {
            return res.status(400).json({
                error: "El talle ingresado no es válido"
            });
        }

        if (!color) {
            return res.status(400).json({
                error: "El color es obligatorio"
            });
        }

        if (!Number.isSafeInteger(cantidad) || cantidad < 0) {
            return res.status(400).json({
                error: "La cantidad debe ser un entero mayor o igual a cero"
            });
        }

        const producto =
            await productosService.obtenerProductoPorId(id);

        if (!producto) {
            return res.status(404).json({
                error: "Producto no encontrado"
            });
        }

        const resultado =
            await productosService.actualizarStock(
                id,
                talle,
                color,
                cantidad
            );

        if (!resultado) {
            return res.status(404).json({
                error: "El talle o color indicado no existe"
            });
        }

        res.json({
            mensaje: "Stock actualizado correctamente",
            producto_id: id,
            talle,
            color,
            cantidad: resultado.cantidad
        });
    } catch (error) {
        console.error("Error al actualizar stock:", error.message);
        res.status(500).json({
            error: "No se pudo actualizar el stock"
        });
    }
}

// Validar datos de un producto
function validarDatosProducto(req, res) {
    const { nombre, marca, precio } = req.body;

    if (
        typeof nombre !== "string" ||
        !nombre.trim() ||
        nombre.trim().length > 120
    ) {
        res.status(400).json({
            error: "El nombre es obligatorio y debe tener hasta 120 caracteres"
        });
        return false;
    }

    if (
        typeof marca !== "string" ||
        !marca.trim() ||
        marca.trim().length > 80
    ) {
        res.status(400).json({
            error: "La marca es obligatoria y debe tener hasta 80 caracteres"
        });
        return false;
    }

    if (
        precio === undefined ||
        precio === null ||
        precio === "" ||
        !Number.isFinite(Number(precio)) ||
        Number(precio) < 0
    ) {
        res.status(400).json({
            error: "El precio debe ser un número mayor o igual a cero"
        });
        return false;
    }

    if (
        req.body.descripcion !== undefined &&
        req.body.descripcion !== null &&
        typeof req.body.descripcion !== "string"
    ) {
        res.status(400).json({
            error: "La descripción debe ser un texto"
        });
        return false;
    }

    if (
        req.body.imagen_url !== undefined &&
        req.body.imagen_url !== null &&
        typeof req.body.imagen_url !== "string"
    ) {
        res.status(400).json({
            error: "La imagen debe ser una URL en formato texto"
        });
        return false;
    }

    return true;
}

// Crear producto
async function crearProducto(req, res) {
    try {
        if (!validarDatosProducto(req, res)) {
            return;
        }

        const producto = {
            nombre: req.body.nombre.trim(),
            marca: req.body.marca.trim(),
            descripcion: req.body.descripcion?.trim() || null,
            precio: Number(req.body.precio),
            imagen_url: req.body.imagen_url?.trim() || null
        };

        const resultado =
            await productosService.crearProducto(producto);

        res.status(201).json({
            mensaje: "Producto creado correctamente",
            producto: resultado
        });
    } catch (error) {
        console.error("Error al crear producto:", error.message);
        res.status(500).json({
            error: "No se pudo crear el producto"
        });
    }
}

// Editar producto
async function editarProducto(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "ID de producto inválido"
            });
        }

        if (!validarDatosProducto(req, res)) {
            return;
        }

       const producto = {
        nombre: req.body.nombre.trim(),
        marca: req.body.marca.trim(),
        descripcion: req.body.descripcion?.trim() || null,
        precio: Number(req.body.precio),
        imagen_url: req.body.imagen_url?.trim() || null,
        deporte: req.body.deporte || null
    };

        const resultado =
            await productosService.editarProducto(id, producto);

        if (!resultado) {
            return res.status(404).json({
                error: "Producto no encontrado o desactivado"
            });
        }

        res.json({
            mensaje: "Producto actualizado correctamente",
            producto: resultado
        });
    } catch (error) {
        console.error("Error al editar producto:", error.message);
        res.status(500).json({
            error: "No se pudo editar el producto"
        });
    }
}

// Desactivar producto
async function desactivarProducto(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "ID de producto inválido"
            });
        }

        const resultado =
            await productosService.desactivarProducto(id);

        if (!resultado) {
            return res.status(404).json({
                error: "Producto no encontrado o ya desactivado"
            });
        }

        res.json({
            mensaje: "Producto desactivado correctamente",
            producto: resultado
        });
    } catch (error) {
        console.error("Error al desactivar producto:", error.message);
        res.status(500).json({
            error: "No se pudo desactivar el producto"
        });
    }
}

// Exportar funciones
module.exports = {
    listarProductos,
    detalleProducto,
    consultarStock,
    modificarStock,
    crearProducto,
    editarProducto,
    desactivarProducto
};
