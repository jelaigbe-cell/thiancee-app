import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";

const Checkout = () => {
  const { cart, getTotal } = useCart();

  const total = getTotal();

  const handleCheckout = async () => {
    try {
      const orderData = {
        items: cart,
        total,
        status: "pending",
      };

      await createOrder(orderData);

      alert("✅ Order placed successfully");
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert("❌ Failed to place order");
    }
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      {cart.map((item) => (
        <div key={item._id}>
          <p>{item.name}</p>
          <p>
            ₦{item.price} x {item.quantity}
          </p>
        </div>
      ))}

      <h3>Total: ₦{total}</h3>

      <button onClick={handleCheckout}>
        Place Order
      </button>
    </div>
  );
};

export default Checkout;