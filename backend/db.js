import { Pool } from "pg";

// This is the connection pool for the PostgreSQL database. It allows us to connect to the database and execute queries.
export const pool = new Pool({
  user: "postgres",
  password: "password",
  host: "localhost",
  port: 5434, //5050
  database: "PERN_todo_db",
});


// Pool 2: AWS_KC_scrape Database
export const quizPool = new Pool({
  user: "postgres",
  password: "password",
  host: 'localhost',
  port: 5434, //5050
  database: "AWS_KC_scrape",
  connectionLimit: 10, // Adjust as needed
});

export default { pool, quizPool };



