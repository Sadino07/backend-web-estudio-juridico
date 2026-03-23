const express = require('express');
const mysql = require('mysql2'); // Importamos el conector
const app = express();
const PORT = 3000;

app.use(express.json());

// 1. Configurar la conexión a la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'app_abogados',      // Tu usuario de HeidiSQL/MySQL
    password: 'admin123',      // Tu contraseña (déjalo vacío si no tenés)
    database: 'estudio_abogados' // El nombre de la base que creaste
});

// 2. Probar la conexión
db.connect((err) => {
    if (err) {
        console.error('Error conectando a la base de datos:', err.message);
        return;
    }
    console.log('¡Conexión exitosa a la base de datos MySQL!');
});

// 3. Nuestro Endpoint de prueba
app.get('/api/status', (req, res) => {
    res.json({ 
        estado: 'Éxito',
        mensaje: '¡El servidor está vivo y conectado a la base de datos!' 
    });
});

// Ruta para recibir consultas del formulario web
app.post('/api/consultas', (req, res) => {
    // 1. Capturamos los datos que manda el frontend
    const { nombre_completo, email, telefono, mensaje } = req.body;

    // 2. Validación básica: que no manden campos vacíos
    if (!nombre_completo || !email || !mensaje) {
        return res.status(400).json({ 
            error: 'Faltan datos obligatorios (nombre, email o mensaje)' 
        });
    }

    // Validar formato de email exacto (ej: texto@texto.com)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'El formato del email no es válido' });
    }

    // Validar que el nombre solo tenga letras (incluyendo acentos y ñ) y espacios
    const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nombreRegex.test(nombre_completo)) {
        return res.status(400).json({ error: 'El nombre contiene caracteres no permitidos' });
    }

    // Nota: El 'mensaje' no lo restringimos tanto con Regex porque un cliente 
    // real va a usar comas, puntos, saltos de línea y números para explicar su caso. 
    // La protección SQL ya la tenemos con la consulta parametrizada (los '?').

    // 3. Preparamos la consulta SQL segura
    const query = `
        INSERT INTO consultas_leads (nombre_completo, email, telefono, mensaje) 
        VALUES (?, ?, ?, ?)
    `;
    
    // 4. Ejecutamos la inserción en la base de datos
    db.query(query, [nombre_completo, email, telefono, mensaje], (err, result) => {
        if (err) {
            console.error('Error al guardar el lead:', err);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
        
        // 5. Le respondemos al frontend que todo salió bien
        res.status(201).json({ 
            mensaje: '¡Consulta recibida y guardada con éxito!',
            id_consulta: result.insertId 
        });
    });
});

// 4. Levantar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});