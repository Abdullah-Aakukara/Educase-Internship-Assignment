const mySql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({path: path.resolve(__dirname, '../../.env')})

const pool = mySql.createPool({
  uri: process.env.MYSQL_URI,
  ssl: {
    rejectUnauthorized: false
  }
});

const createTableQuery =  `CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  address VARCHAR(150) NOT NULL,
  latitude FLOAT NOT NULL, 
  longitude FLOAT NOT NULL
  );
`

// create DATABASE if not exist
const initDB = async () => {
  try {
    const [res] = await pool.query('DELETE FROM schools');
    console.log("Database initialized!")
  } catch(err) {
    console.error("Database initialization failed:", err.message);
    process.exit(1); //stop the server, if failed.
  }
}

initDB();

module.exports = pool;


