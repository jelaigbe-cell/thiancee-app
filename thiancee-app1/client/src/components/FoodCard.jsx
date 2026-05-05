import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function FoodCard({ item }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card">
      <div style={{ position: "relative" }}>
        <img
          src={item.image}
          alt={item.name}
          style={{
            width: "100%",
            height: "140px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />
      </div>

      <h3 style={{ margin: "10px 0 5px" }}>{item.name}</h3>

      <div className="price">₦{item.price}</div>

      <button className="add-btn" onClick={() => addToCart(item)}>
        Add to Cart
      </button>
    </div>
  );
}

export default FoodCard;