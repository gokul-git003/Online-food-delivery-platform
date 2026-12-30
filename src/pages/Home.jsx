
import { Link } from "react-router-dom";
import FoodCard from "../components/FoodCard";

const foods = [
    {
        id: 1,
        name: "Burger",
        price: 149,
        image: "/images/burger.jpg",
        description: "Fresh and tasty burger"
    },
    {
        id: 2,
        name: "Pizza",
        price: 249,
        image: "/images/pizza.jpg",
        description: "Delicious cheese pizza"
    },
    {
        id: 3,
        name: "Dosa",
        price: 89,
        image: "/images/dosa.jpg",
        description: "Crispy masala dosa"
    }
];

function Home({ addToCart }) {

    return (
        <>
            <section className="hero">

                <h1>Delicious Food Delivered To You!</h1>

                <p>Order your favourite food online.</p>

                <Link to="/menu">
                    <button>Explore Menu</button>
                </Link>

            </section>

            <section className="section">

                <h2>Popular Foods</h2>

                <div className="food-container">

                    {foods.map((food) => (
                        <FoodCard
                            key={food.id}
                            food={food}
                            addToCart={addToCart}
                        />
                    ))}

                </div>

            </section>
        </>
    );
}

export default Home;
