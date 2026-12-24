const productosService = require("../services/productosService");
const generos = ["Hombre", "Mujer", "Niño", "Unisex"];

async function listarProductos(req, res) {
    try {
        const filtros = {};
        for (const campo of ["buscar", "marca", "deporte"]) {
            if (req.query[campo]) filtros[campo] = String(req.query[campo]);
        }
        if (req.query.genero) {
            if (!generos.includes(req.query.genero)) return res.status(400).json({ error: "Género inválido" });
            filtros.genero = req.query.genero;
        }
        if (req.query.talle !== undefined) {
            const talle = Number(req.query.talle);
            if (!Number.isFinite(talle) || talle <= 0) return res.status(400).json({ error: "El talle ingresado no es válido" });
            filtros.talle = talle;
        }
        res.json(await productosService.obtenerProductos(filtros));
    } catch (error) {
        console.error("Error al listar productos:", error.message);
        res.status(500).json({ error: "No se pudieron obtener los productos" });
    }
}

async function detalleProducto(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "ID de producto inválido" });
        const producto = await productosService.obtenerProductoPorId(id);
        if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
        res.json(producto);
    } catch (error) {
        console.error("Error al consultar producto:", error.message);
        res.status(500).json({ error: "No se pudo obtener el producto" });
    }
}

async function consultarStock(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "ID de producto inválido" });
        const producto = await productosService.obtenerProductoPorId(id);
        if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
        const stock = await productosService.obtenerStockPorProducto(id);
        res.json({ producto_id: id, nombre: producto.nombre, stock });
    } catch (error) {
        console.error("Error al consultar stock:", error.message);
        res.status(500).json({ error: "No se pudo consultar el stock" });
    }
}

async function modificarStock(req, res) {
    try {
        const id = Number(req.params.id);
        const talle = Number(req.body.talle);
        const color = String(req.body.color || "").trim();
        const cantidad = req.body.cantidad;
        if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "ID de producto inválido" });
        if (!Number.isFinite(talle) || talle <= 0) return res.status(400).json({ error: "El talle ingresado no es válido" });
        if (!color) return res.status(400).json({ error: "El color es obligatorio" });
        if (!Number.isSafeInteger(cantidad) || cantidad < 0) return res.status(400).json({ error: "La cantidad debe ser un entero mayor o igual a cero" });
        const producto = await productosService.obtenerProductoPorId(id);
        if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
        const resultado = await productosService.actualizarStock(id, talle, color, cantidad);
        if (!resultado) return res.status(404).json({ error: "El talle o color indicado no existe" });
        res.json({ mensaje: "Stock actualizado correctamente", producto_id: id, talle, color, cantidad: resultado.cantidad });
    } catch (error) {
        console.error("Error al actualizar stock:", error.message);
        res.status(500).json({ error: "No se pudo actualizar el stock" });
    }
}

function validarDatosProducto(req, res) {
    const { nombre, marca, precio, descripcion, imagen_url, genero } = req.body;
    if (typeof nombre !== "string" || !nombre.trim() || nombre.trim().length > 120) {
        res.status(400).json({ error: "El nombre es obligatorio y debe tener hasta 120 caracteres" }); return false;
    }
    if (typeof marca !== "string" || !marca.trim() || marca.trim().length > 80) {
        res.status(400).json({ error: "La marca es obligatoria y debe tener hasta 80 caracteres" }); return false;
    }
    if (precio === undefined || precio === null || precio === "" || !Number.isFinite(Number(precio)) || Number(precio) < 0) {
        res.status(400).json({ error: "El precio debe ser un número mayor o igual a cero" }); return false;
    }
    if (descripcion != null && typeof descripcion !== "string") {
        res.status(400).json({ error: "La descripción debe ser un texto" }); return false;
    }
    if (imagen_url != null && typeof imagen_url !== "string") {
        res.status(400).json({ error: "La imagen debe ser una URL en formato texto" }); return false;
    }
    if (genero != null && genero !== "" && !generos.includes(genero)) {
        res.status(400).json({ error: "Género inválido" }); return false;
    }
    return true;
}

function datosProducto(body) {
    return {
        nombre: body.nombre.trim(), marca: body.marca.trim(),
        descripcion: body.descripcion?.trim() || null,
        precio: Number(body.precio), imagen_url: body.imagen_url?.trim() || null,
        deporte: body.deporte?.trim() || null, genero: body.genero || null
    };
}

async function crearProducto(req, res) {
    try {
        if (!validarDatosProducto(req, res)) return;
        const resultado = await productosService.crearProducto(datosProducto(req.body));
        res.status(201).json({ mensaje: "Producto creado correctamente", producto: resultado });
    } catch (error) {
        console.error("Error al crear producto:", error.message);
        res.status(500).json({ error: "No se pudo crear el producto" });
    }
}

async function editarProducto(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "ID de producto inválido" });
        if (!validarDatosProducto(req, res)) return;
        const resultado = await productosService.editarProducto(id, datosProducto(req.body));
        if (!resultado) return res.status(404).json({ error: "Producto no encontrado o desactivado" });
        res.json({ mensaje: "Producto actualizado correctamente", producto: resultado });
    } catch (error) {
        console.error("Error al editar producto:", error.message);
        res.status(500).json({ error: "No se pudo editar el producto" });
    }
}

async function desactivarProducto(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: "ID de producto inválido" });
        const resultado = await productosService.desactivarProducto(id);
        if (!resultado) return res.status(404).json({ error: "Producto no encontrado o ya desactivado" });
        res.json({ mensaje: "Producto desactivado correctamente", producto: resultado });
    } catch (error) {
        console.error("Error al desactivar producto:", error.message);
        res.status(500).json({ error: "No se pudo desactivar el producto" });
    }
}

module.exports = { listarProductos, detalleProducto, consultarStock, modificarStock, crearProducto, editarProducto, desactivarProducto };
