const db = require("../config/db");

const UserModel = {
  // Function to create a new user in the database
  create: async (name, email, password, phone, role = "customer") => {
    const sql = `
      INSERT INTO users (name, email, password, phone, role) 
      VALUES (?, ?, ?, ?, ?)
    `;
    
    // Using array elements prevents SQL injection attacks!
    const [result] = await db.execute(sql, [name, email, password, phone, role]);
    return result;
  },

  // Function to find an existing user by email (useful for checking duplicates and login)
  findByEmail: async (email) => {
    const sql = `SELECT * FROM users WHERE email = ?`;
    const [rows] = await db.execute(sql, [email]);
    return rows[0]; // returns the first user found, or undefined
  }
};

module.exports = UserModel;