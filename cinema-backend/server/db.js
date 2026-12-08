import 'dotenv/config';
import  {createPool} from 'mysql2/promise';

if (!process.env.DB_PASSWORD) {
    throw new Error('Define la variable de entorno DB_PASSWORD antes de iniciar el servidor.');
}

export const pool = createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "dbcinema",
});
