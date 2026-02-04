import express from "express";
import { config } from "./config.js";

export function createApp() {
    const app = express();
    //Routes
    app.get("/", (req, res) => {
        res.send(`Bienvenue dans l'application express.js de TY!`);
    });
    return app;
} 
