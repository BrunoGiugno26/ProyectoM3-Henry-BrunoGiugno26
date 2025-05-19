import "dotenv/config";
import { IConfig } from "../interfaces/configInterface";

export const Config: IConfig = {
    PORT: parseInt(process.env.PORT || '3000', 10),
    DB_HOST: process.env.DB_HOST,
    DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_USERNAME: process.env.DB_USER,
    DB_NAME: process.env.DB_NAME,
    DB_SYNC: process.env.DB_SYNCHRONIZE === 'true',
    DB_DROPSCHEMA: process.env.DB_DROPSCHEMA === 'true',
    DB_LOGG: process.env.DB_LOGGING === 'true',
};