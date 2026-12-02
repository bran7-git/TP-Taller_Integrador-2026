const path = require("path");
require("dotenv").config({
    path: path.resolve(__dirname, "../../.env")
});

const bcrypt = require("bcrypt");
const pool = require("../db/database");
const readline = require("readline");

const interfaz = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function preguntar(texto) {
    return new Promise((resolve) => {
        interfaz.question(texto, resolve);
    });
}

async function crearAdmin() {
    try {
        const nombre = (await preguntar("Nombre del administrador: ")).trim();
        const email = (await preguntar("Email del administrador: "))
            .trim()
            .toLowerCase();
        const password = await preguntar("Contraseña del administrador: ");

        if (!nombre || !email || password.length < 8) {
            console.log("Datos inválidos. La contraseña debe tener al menos 8 caracteres.");
            return;
        }

        const rol = await pool.query(
            "SELECT id FROM roles WHERE nombre = 'admin'"
        );

        if (rol.rows.length === 0) {
            throw new Error("No existe el rol admin en la base de datos");
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO usuarios (nombre, email, password_hash, rol_id)
             VALUES ($1, $2, $3, $4)`,
            [nombre, email, passwordHash, rol.rows[0].id]
        );

        console.log("Administrador creado correctamente.");

    } catch (error) {
        if (error.code === "23505") {
            console.log("Ya existe un usuario registrado con ese email.");
        } else {
            console.error("Error al crear administrador:", error.message);
        }
    } finally {
        interfaz.close();
        await pool.end();
    }
}

crearAdmin();