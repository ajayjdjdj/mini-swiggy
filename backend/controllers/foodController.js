const FoodModel = require("../models/foodModel");

// 1. Existing function to add food items
const addFoodItem = async (req, res) => {
  try {
    const { restaurant_id, name, price, description } = req.body;
    if (!restaurant_id || !name || !price) {
      return res.status(400).json({ message: "Restaurant ID, name, and price are required, mama!" });
    }
    await FoodModel.create(restaurant_id, name, price, description);
    res.status(201).json({ success: true, message: "Food item added to the menu successfully! 🍗🍟" });
  } catch (error) {
    res.status(500).json({ message: "Server error while adding food item", error: error.message });
  }
};

// 👈 NEW FUNCTION: Get menu items for a specific restaurant
const getMenuByRestaurant = async (req, res) => {
  try {
    const { restaurant_id } = req.params; // Grab ID from URL path parameters
    const menu = await FoodModel.getByRestaurant(restaurant_id);
    
    res.status(200).json({
      success: true,
      data: menu
    });
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching menu", error: error.message });
  }
};

module.exports = { addFoodItem, getMenuByRestaurant };