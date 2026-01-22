const express = require("express");
const path = require("path");
const db = require("./database/db");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 3000;

// Middlewares para leer datos del formulario o JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos (HTML, CSS, JS del front)
app.use(express.static(path.join(__dirname, "public")));

// -- Registro --
app.post("/register", async (req, res) => { // <--- Agregamos 'async' aquí
    const { name, email, password } = req.body;

    if (!name || !email || !password) 
    {
        return res.json({ success: false, message: "Campos incompletos" });
    }

    const checkQuery = "SELECT * FROM users WHERE email = ?";

    db.get(checkQuery, [email], async (err, row) => { // <--- 'async' también aquí
        if (err) return res.json({ success: false, message: "Error DB" });
        if (row) return res.json({ success: false, message: "Usuario ya existe" });

        try {
            // Encriptamos antes de insertar
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            const insertQuery = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
            
            // Guardamos la contraseña YA ENCRIPTADA
            db.run(insertQuery, [name, email, hashedPassword], function(err) {
                if (err) return res.json({ success: false, message: "Error al registrar" });
                res.json({ success: true });
            });
        } catch (error) {
            res.json({ success: false, message: "Error al encriptar" });
        }
    });
});
// -------------------- LOGIN --------------------
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = ?";

    db.get(query, [email], async (err, user) => {
        if (err || !user) return res.json({ success: false, message: "Usuario no encontrado" });

        // Comparamos la clave ingresada con el hash de la DB
        const match = await bcrypt.compare(password, user.password);

        if (match) {
            res.json({ success: true, user: { name: user.name } });
        } else {
            res.json({ success: false, message: "Contraseña incorrecta" });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
