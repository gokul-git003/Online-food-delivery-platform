
import React, { useState } from "react";
import FoodCard from "../components/FoodCard";

function Menu({ addToCart }) {

  const [search, setSearch] = useState("");

  // Food items
  const foods = [
    {
      id: 1,
      name: "Burger",
      price: 120,
      image: "/images/burger.jpg",
      description: "Delicious cheese burger"
    },
    {
      id: 2,
      name: "Pizza",
      price: 250,
      image: "/images/pizza.jpg",
      description: "Fresh and tasty pizza"
    },
    {
      id: 3,
      name: "Dosa",
      price: 80,
      image: "/images/dosa.jpg",
      description: "Crispy masala dosa"
    },
    {
      id: 4,
      name: "Biryani",
      price: 180,
      image: "/images/biryani.jpg",
      description: "Spicy and delicious biryani"
    },
    {
      id: 5,
      name: "Noodles",
      price: 130,
      image: "/images/noodles.jpg",
      description: "Hot and tasty noodles"
    },
    {
      id: 6,
      name: "Cake",
      price: 100,
      image: "/images/cake.jpg",
      description: "Fresh chocolate cake"
    }
  ];

  // Search food items
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="menu-container">

      <h1>Our Food Menu</h1>

      <p className="menu-description">
        Choose your favourite food and order now!
      </p>

      {/* Search Bar */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search your favourite food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Food Cards */}
      <div className="food-grid">

        {filteredFoods.length > 0 ? (

          filteredFoods.map((food) => (

            <FoodCard
              key={food.id}
              food={food}
              addToCart={addToCart}
            />

          ))

        ) : (

          <p className="no-food">
            No food items found!
          </p>

        )}

      </div>

    </div>
  );
}

export default Menu;
