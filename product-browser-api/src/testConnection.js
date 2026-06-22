require("dotenv").config();

console.log(process.env.DATABASE_URL);

const pool = require("./config/db");

(async () => {
  const result = await pool.query("SELECT NOW()");
  console.log(result.rows);
})();