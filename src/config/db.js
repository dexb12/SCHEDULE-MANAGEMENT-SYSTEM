import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

// Create a connection pool (handles multiple requests efficiently)
const dbConnection = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Test connection
dbConnection.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database.");
    connection.release(); // release connection after testing
  }
});

export default dbConnection;
