const db = require("../config/db");

const RestaurantModel = {
  // Function to insert a new restaurant into the database
  create: async (name, cuisine, address, phone, owner_id) => {
    const sql = `
      INSERT INTO restaurants (name, cuisine, address, phone, owner_id) 
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [name, cuisine, address, phone, owner_id]);
    return result;
  },

  // Function to fetch all restaurants so customers can browse them later
  getAll: async () => {
    const sql = `SELECT * FROM restaurants`;
    const [rows] = await db.execute(sql);
    return rows;
  }
};

module.exports = RestaurantModel;