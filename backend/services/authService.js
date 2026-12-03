
const pool = require("../db/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function iniciarSesion(email, password) {
    const consulta = `
        SELECT
            u.id,
            u.nombre,
            u.email,
            u.password_hash,
            r.nombre AS rol
        FROM usuarios u
        INNER JOIN roles r ON u.rol_id = r.id
        WHERE u.email = $1
          AND u.activo = TRUE
    `;

    const resultado = await pool.query(consulta, [email]);

    if (resultado.rows.length === 0) {
        return null;
    }

    const usuario = resultado.rows[0];

    if (!usuario.password_hash) {
        return null;
    }

    const contrasenaValida = await bcrypt.compare(
        password,
        usuario.password_hash
    );

    if (!contrasenaValida) {
        return null;
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET no está configurado");
    }

    const token = jwt.sign(
        {
            id: usuario.id,
            rol: usuario.rol
        },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );

    return {
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        },
        token
    };
}

async function registrarUsuario(nombre, email, password) {
    // Verificar si el correo ya está registrado
    const usuarioExistente = await pool.query(
        "SELECT id FROM usuarios WHERE email = $1",
        [email]
    );

    if (usuarioExistente.rows.length > 0) {
        const error = new Error("Ese correo ya está registrado");
        error.code = "EMAIL_EXISTS";
        throw error;
    }

    // Obtener el rol cliente
    const resultadoRol = await pool.query(
        "SELECT id FROM roles WHERE nombre = 'cliente'"
    );

    if (resultadoRol.rows.length === 0) {
        throw new Error("No se encontró el rol cliente en la base de datos");
    }

    const rolClienteId = resultadoRol.rows[0].id;

    // Encriptar la contraseña
    const passwordHash = await bcrypt.hash(password, 10);

    // Crear el usuario como cliente activo
    const resultado = await pool.query(
        `
        INSERT INTO usuarios (
            nombre,
            email,
            password_hash,
            rol_id,
            activo
        )
        VALUES ($1, $2, $3, $4, TRUE)
        RETURNING id, nombre, email
        `,
        [nombre, email, passwordHash, rolClienteId]
    );

    return resultado.rows[0];
}

module.exports = {
    iniciarSesion,
    registrarUsuario
};
