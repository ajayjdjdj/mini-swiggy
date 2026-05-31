const mysql = require('mysql2');

// Create a connection pool to manage database connections
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '24T91A0578', // ⚠️ Replace this with your real MySQL password
  database: 'mini_swiggy',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test if the connection actually works
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed, mama!: ', err.message);
  } else {
    console.log('Connected to MySQL Database successfully! 🚀');
    connection.release(); // release the connection back to the pool
  }
});

// Export the pool using promises so we can use async/await later
module.exports = pool.promise();