import app from "./app.js";

const port = process.env.APP_PORT;
// Escuta as requisições
app.listen(port);
