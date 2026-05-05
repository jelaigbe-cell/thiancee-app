import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CategoryCarousel({ category }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2 className="category-title">{category.category}</h2>

      <div className="carousel">
        {category.items.map((item, index) => (
          <div
            key={item.id}
            className="card"
            style={{ animationDelay: `${index * 0.04}s` }}
          >
            <img src={item.image} alt={item.name} />

            <h3 style={{ margin: "8px 0 4px" }}>
              {item.name}
            </h3>

            <p className="desc">{item.description}</p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "10px",
                alignItems: "center"
              }}
            >
              <span className="price">₦{item.price}</span>

              <button
                className="add-btn"
                onClick={() => addToCart(item)}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryCarousel;