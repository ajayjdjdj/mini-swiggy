import { useState } from "react";
import axios from "axios";

function App() {
  // 1. Core State Boxes
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [activeRestaurantName, setActiveRestaurantName] = useState("");
  const [activeRestaurantId, setActiveRestaurantId] = useState(null);

  // 🛒 Cart States
  const [cart, setCart] = useState(null); 
  const [orderMessage, setOrderMessage] = useState("");

  // 📜 NEW: Dynamic Menu State Box
  const [menuItems, setMenuItems] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all restaurants
  const fetchRestaurants = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/restaurants/all");
      if (response.data.success) {
        setRestaurants(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    }
  };

  // 👈 NEW: Fetch real menu items from backend for selected restaurant
  const handleViewMenu = async (restaurantId, restaurantName) => {
    setActiveRestaurantName(restaurantName);
    setActiveRestaurantId(restaurantId);
    setMenuItems([]); // Clear previous menu data while loading
    setOrderMessage(""); // Clear checkout messages

    try {
      const response = await axios.get(`http://localhost:5000/api/food/menu/${restaurantId}`);
      if (response.data.success) {
        setMenuItems(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching menu items:", error);
    }
  };

  // Handle Login / Registration
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const url = isLoginView ? "http://localhost:5000/api/users/login" : "http://localhost:5000/api/users/register";
    const dataPacket = isLoginView ? { email, password } : { name, email, password, phone, role: "customer" };

    try {
      const response = await axios.post(url, dataPacket);
      if (response.data.success) {
        setMessage(response.data.message);
        if (isLoginView) {
          setUserEmail(email);
          setTimeout(() => {
            setIsLoggedIn(true);
            fetchRestaurants();
          }, 1000);
        }
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong, mama!");
    }
  };

  // Add item to shopping cart
  const addToCart = (itemName, price) => {
    setOrderMessage("");
    setCart({
      name: itemName,
      price: Number(price),
      quantity: 1,
      total: Number(price)
    });
  };

  // Send checkout data to backend orders table
  const handleCheckout = async () => {
    if (!cart) return;
    try {
      const response = await axios.post("http://localhost:5000/api/orders/place", {
        user_email: userEmail,
        restaurant_id: activeRestaurantId,
        item_name: cart.name,
        quantity: cart.quantity,
        total_price: cart.total
      });

      if (response.data.success) {
        setOrderMessage(response.data.message);
        setCart(null);
      }
    } catch (error) {
      setOrderMessage(error.response?.data?.message || "Checkout failed, mama!");
    }
  };

  if (isLoggedIn) {
    return (
      <div style={{ padding: "40px", fontFamily: "Arial, sans-serif", maxWidth: "800px", margin: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Mini Swiggy Dashboard 🍛🔥</h2>
          <button onClick={() => { setIsLoggedIn(false); setCart(null); }} style={{ padding: "8px 15px", background: "#333", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
            Logout
          </button>
        </div>
        <p>Logged in as: <strong>{userEmail}</strong></p>
        <hr />

        {/* Restaurants Feed */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px", marginTop: "30px" }}>
          {restaurants.map((res) => (
            <div key={res.id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", backgroundColor: "#fff" }}>
              <h3 style={{ margin: "0 0 10px 0", color: "#fc8019" }}>{res.name}</h3>
              <p style={{ margin: "5px 0", fontWeight: "bold", fontSize: "14px", color: "#555" }}>🍳 {res.cuisine}</p>
              <p style={{ margin: "5px 0", fontSize: "13px", color: "#777" }}>📍 {res.address}</p>
              
              <button 
                onClick={() => handleViewMenu(res.id, res.name)} // 👈 RUN NEW ROUTE CALL
                style={{ marginTop: "10px", width: "100%", padding: "8px", background: "#fc8019", color: "white", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}
              >
                View Menu
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic Menu Section */}
        {activeRestaurantName && (
          <div style={{ marginTop: "40px", padding: "20px", border: "2px dashed #fc8019", borderRadius: "10px", backgroundColor: "#fff8f2" }}>
            <h3>Menu for {activeRestaurantName} 📜</h3>
            
            {menuItems.length === 0 ? (
              <p style={{ color: "#777" }}>No dishes added for this restaurant yet. Add items via Thunder Client on port 5000, mama!</p>
            ) : (
              menuItems.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #eee" }}>
                  <div>
                    <strong>{item.name} 🍽️</strong>
                    <p style={{ margin: "5px 0 0 0", fontSize: "13px", color: "#666" }}>{item.description || "Freshly cooked delicious meal."}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ color: "#fc8019", fontWeight: "bold" }}> can adjust: ₹{Number(item.price).toFixed(2)}</span>
                    <br />
                    <button 
                      onClick={() => addToCart(item.name, item.price)} 
                      style={{ marginTop: "5px", padding: "5px 10px", background: "#60b246", color: "white", border: "none", borderRadius: "3px", cursor: "pointer", fontWeight: "bold" }}
                    >
                      ADD +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Shopping Cart Floating Box */}
        {cart && (
          <div style={{ marginTop: "30px", padding: "20px", background: "#333", color: "white", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h4 style={{ margin: 0 }}>Your Cart 🛒</h4>
              <p style={{ margin: "5px 0 0 0", fontSize: "14px", color: "#ccc" }}>{cart.name} (x{cart.quantity})</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <span style={{ fontWeight: "bold", fontSize: "18px", color: "#fc8019" }}>An amount of: ₹{cart.total.toFixed(2)}</span>
              <button 
                onClick={handleCheckout}
                style={{ padding: "10px 20px", background: "#fc8019", color: "white", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}
              >
                Place Order 🚀
              </button>
            </div>
          </div>
        )}

        {/* Order Status Message Popup */}
        {orderMessage && (
          <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#e7f9ee", borderLeft: "5px solid #60b246", color: "#1e4620", fontWeight: "bold", borderRadius: "4px" }}>
            {orderMessage}
          </div>
        )}

      </div>
    );
  }

  // Auth Layout
  return (
    <div style={{ padding: "50px", fontFamily: "Arial, sans-serif", maxWidth: "400px", margin: "auto" }}>
      <h2>Mini Swiggy - {isLoginView ? "Login 🔑" : "Create Account 🍔"}</h2>
      <hr />
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        {!isLoginView && <input type="text" placeholder="Enter Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />}
        <input type="email" placeholder="Enter Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
        <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
        {!isLoginView && <input type="text" placeholder="Enter Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />}
        <button type="submit" style={{ padding: "12px", background: "#fc8019", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>{isLoginView ? "Sign In" : "Register Now"}</button>
      </form>
      <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
        {isLoginView ? "Don't have an account? " : "Already have an account? "}
        <span onClick={() => { setIsLoginView(!isLoginView); setMessage(""); }} style={{ color: "#fc8019", cursor: "pointer", fontWeight: "bold", textDecoration: "underline" }}>{isLoginView ? "Register here" : "Login here"}</span>
      </p>
      {message && <div style={{ marginTop: "20px", padding: "10px", backgroundColor: "#f3f3f3", borderLeft: "5px solid #fc8019", fontWeight: "bold" }}>{message}</div>}
    </div>
  );
}

export default App;