const db = require("../config/db");

const FoodModel = {
  // Function to add a food item to a specific restaurant
  create: async (restaurant_id, name, price, description) => {
    const sql = `
      INSERT INTO food_items (restaurant_id, name, price, description) 
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [restaurant_id, name, price, description]);
    return result;
  },

  // Function to get all food items belonging to one specific restaurant
  getByRestaurant: async (restaurant_id) => {
    const sql = `SELECT * FROM food_items WHERE restaurant_id = ? AND is_available = TRUE`;
    const [rows] = await db.execute(sql, [restaurant_id]);
    return rows;
  }
};

module.exports = FoodModel;