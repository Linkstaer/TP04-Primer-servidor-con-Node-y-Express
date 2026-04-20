import express from "express";
import { obtenerHora, obtenerFechaCompleta } from "./time.js";

const app = express();

app.get("/", (req, res) => {
    res.send("servidor de hora");
});

app.get("/hora", (req, res) => {
    res.send(obtenerHora());
});

app.get("fecha-completa", (req, res) => {
    res.send(obtenerFechaCompleta());
});

app.use((req, res) => {
    res.status(404).send(`
        <h1>Error 404</h1>
        <img src="https://http.cat/404" />
    `);
});

export default app;