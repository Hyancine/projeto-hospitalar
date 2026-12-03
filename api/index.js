
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Caminho do banco de dados
const DB_FILE = path.join(__dirname, "../backend/db.json");

// Leitura do banco de dados
function readDB() {
    try {
        if (!fs.existsSync(DB_FILE)) {
            return {
                usuarios: [],
                pacientes: [],
                triagens: [],
                consultas: []
            };
        }

        return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    } catch (error) {
        console.error("Erro ao ler banco de dados:", error);
        return {
            usuarios: [],
            pacientes: [],
            triagens: [],
            consultas: []
        };
    }
}

// Escrita do banco de dados
function writeDB(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Erro ao salvar banco de dados:", error);
        throw error;
    }
}

// Disponibilizar frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Verificar servidor
app.get("/health", (req, res) => {
    res.json({
        status: "online",
        hospital: "Hospital Santa Maria"
    });
});

// Consultar triagens
app.get("/triagens", (req, res) => {
    const db = readDB();
    res.json(db.triagens || []);
});

// Consultar pacientes
app.get("/pacientes", (req, res) => {
    const db = readDB();
    res.json(db.pacientes || []);
});

// Página inicial
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Hospital Santa Maria iniciado na porta ${PORT}`);
});
