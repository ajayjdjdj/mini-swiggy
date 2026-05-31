const db = require("../config/db");

const OrderModel = {
  createOrder: async (user_email, restaurant_id, item_name, quantity, total_price) => {
    const sql = `
      INSERT INTO orders (user_email, restaurant_id, item_name, quantity, total_price)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [user_email, restaurant_id, item_name, quantity, total_price]);
    return result;
  }
};

module.exports = OrderModel;