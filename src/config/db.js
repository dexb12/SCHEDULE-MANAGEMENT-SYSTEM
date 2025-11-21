import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

console.log("DB_NAME:", process.env.DB_NAME);

// Create a connection pool (handles multiple requests efficiently)
const dbConnection = mysql
  .createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  })
  .promise();

// Test connection

(async () => {
  try {
    const connection = await dbConnection.getConnection();
    console.log("Connected to MySQL database.");
    connection.release();
  } catch (err) {
    console.error("Database connection failed:", err);
  }
})();

export default dbConnection;
