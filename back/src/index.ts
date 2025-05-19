import { Config } from "./config/envs";
import server from "./server";
import "reflect-metadata";
import * as dotenv from 'dotenv';
import { AppDataSource } from "./config/dataSource";

dotenv.config({ path: '.env' });

AppDataSource.initialize()
.then(() => {
    console.log("Conexión a la base de datos realizada con éxito");
    server.listen(Config.PORT, () => {
    console.log(`El servidor está escuchando en ${Config.PORT}`);
    });
})
.catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
});
