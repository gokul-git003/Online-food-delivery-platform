
function FoodCard({ food, addToCart }) {

    return (
        <div className="food-card">

            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>

            <p>{food.description}</p>

            <h4>₹{food.price}</h4>

            <button onClick={() => addToCart(food)}>
                Add to Cart
            </button>

        </div>
    );
}

export default FoodCard;
