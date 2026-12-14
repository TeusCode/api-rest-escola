import dotenv from "dotenv";
dotenv.config();
import { resolve } from "path";

import "./database/index.js";

import express from "express";
import homeRoutes from "./routes/homeRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import tokenRoutes from "./routes/tokenRoutes.js";
import alunoRoutes from "./routes/alunoRoutes.js";
import fotoRoutes from "./routes/fotoRoutes.js";

class App {
  constructor() {
    this.app = express();
    this.middlewares();
    this.routes();
  }
  middlewares() {
    this.app.use(express.urlencoded({ extended: true })); //Habilita o express, para interpretar dados no corpo da requisição e coloque esses valores em req.body
    this.app.use(express.json()); //Habilita a leitura de json, e converte para objeto em req.body
    this.app.use(
      express.static("images", resolve(__dirname, "..", "uploads", "images")),
    ); //Habilita a pasta de arquivos staticos
  }
  routes() {
    this.app.use("/", homeRoutes);
    this.app.use("/users/", userRoutes);
    this.app.use("/tokens/", tokenRoutes);
    this.app.use("/alunos/", alunoRoutes);
    this.app.use("/fotos/", fotoRoutes);
  }
}

export default new App().app;
