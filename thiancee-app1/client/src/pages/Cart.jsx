import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    addToCart,
    deleteFromCart,
    clearCart,
    total
  } = useCart();

  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Your cart is empty 🛒</h2>
        <button
          onClick={() => navigate("/menu")}
          style={{
            marginTop: "15px",
            padding: "10px 15px",
            background: "#e63946",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Go to Menu
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#fff", minHeight: "100vh" }}>
      <h1>🛒 Your Cart</h1>

      {/* CART ITEMS */}
      {cart.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px",
            borderBottom: "1px solid #eee"
          }}
        >
          {/* LEFT */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <img
              src={
                item.image ||
                "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
              }
              alt={item.name}
              style={{
                width: "60px",
                height: "60px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />

            <div>
              <h4 style={{ margin: 0 }}>{item.name}</h4>
              <p style={{ margin: 0 }}>₦{item.price}</p>
            </div>
          </div>

          {/* CONTROLS */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            
            <button onClick={() => removeFromCart(item._id)}>
              -
            </button>

            <span>{item.qty}</span>

            <button onClick={() => addToCart(item)}>
              +
            </button>

            <button
              onClick={() => deleteFromCart(item._id)}
              style={{ color: "red" }}
            >
              x
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL SECTION */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          borderTop: "2px solid #eee",
          display: "flex",
          justifyContent: "space-between"
        }}
      >
        <h2>Total: ₦{total}</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={clearCart}
            style={{
              background: "#333",
              color: "#fff",
              border: "none",
              padding: "10px",
              borderRadius: "6px"
            }}
          >
            Clear Cart
          </button>

          <button
            onClick={() => navigate("/checkout")}
            style={{
              background: "#e63946",
              color: "#fff",
              border: "none",
              padding: "10px",
              borderRadius: "6px"
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;