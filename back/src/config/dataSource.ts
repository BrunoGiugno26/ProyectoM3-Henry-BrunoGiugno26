import { DataSource } from "typeorm";
import { Config } from "../config/envs";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: Config.DB_HOST,
    port: Config.DB_PORT,
    username: Config.DB_USERNAME,
    password: Config.DB_PASSWORD,
    database: Config.DB_NAME,
    synchronize: Config.DB_SYNC,
    dropSchema: Config.DB_DROPSCHEMA,
    logging: Config.DB_LOGG,
    entities: ["src/entities/**/*.ts"],
    subscribers: [],
    migrations: []
});