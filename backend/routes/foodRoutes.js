const express = require("express");
const router = express.Router();
const { addFoodItem, getMenuByRestaurant } = require("../controllers/foodController");

// Route to add a menu item (POST /api/food/add)
router.post("/add", addFoodItem);

// 👈 NEW ROUTE: Get items for a specific restaurant (GET /api/food/menu/:restaurant_id)
router.get("/menu/:restaurant_id", getMenuByRestaurant);

module.exports = router;