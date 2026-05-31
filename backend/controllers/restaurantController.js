const RestaurantModel = require("../models/restaurantModel");

// 1. Logic to ADD a restaurant
const addRestaurant = async (req, res) => {
  try {
    const { name, cuisine, address, phone, owner_id } = req.body;

    if (!name || !cuisine || !address) {
      return res.status(400).json({ message: "Name, cuisine, and address are required, mama!" });
    }

    await RestaurantModel.create(name, cuisine, address, phone, owner_id);

    res.status(201).json({
      success: true,
      message: "Restaurant added successfully! 🍔🍕"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while adding restaurant", error: error.message });
  }
};

// 2. Logic to FETCH ALL restaurants 👈 NEW CODE
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await RestaurantModel.getAll();
    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching restaurants", error: error.message });
  }
};

// 3. Export both functions
module.exports = { addRestaurant, getRestaurants };