const express = require("express");
const router = express.Router();
const { addRestaurant, getRestaurants } = require("../controllers/restaurantController");

// Route to add a restaurant (POST)
router.post("/add", addRestaurant);

// Route to get all restaurants (GET) 👈 ADD THIS LINE
router.get("/all", getRestaurants);

module.exports = router;