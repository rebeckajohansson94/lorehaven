import mysql from "mysql2/promise";

// creates a pool of reusable connections to our MySQL database.
export const db = mysql.createPool({
  host: process.env.DATABASE_HOST,
  // TiDB uses port 4000, local MySQL uses 3306.
  port: Number(process.env.DATABASE_PORT ?? 3306),
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  // TiDB requires an encrypted connection, local MySQL doesn't.
  ssl:
    process.env.DATABASE_SSL === "true"
      ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
      : undefined,
  waitForConnections: true,
  connectionLimit: 10,
});
