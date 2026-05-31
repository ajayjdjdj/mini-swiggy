const express = require("express");
const router = express.Router();
const OrderModel = require("../models/orderModel");

// Route to place a new order (POST /api/orders/place)
router.post("/place", async (req, res) => {
  try {
    const { user_email, restaurant_id, item_name, quantity, total_price } = req.body;

    if (!user_email || !restaurant_id || !item_name || !total_price) {
      return res.status(400).json({ message: "Missing order details, mama!" });
    }

    await OrderModel.createOrder(user_email, restaurant_id, item_name, quantity, total_price);

    res.status(201).json({
      success: true,
      message: "Order placed successfully! Your food is on the way! 🛵💨"
    });
  } catch (error) {
    res.status(500).json({ message: "Server error placing order", error: error.message });
  }
});

module.exports = router;