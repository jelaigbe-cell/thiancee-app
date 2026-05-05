import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { useCart } from "../context/CartContext";

function Menu() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  // 🔥 AUTO REFRESH MENU
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  // 📦 GROUP BY CATEGORY
  const grouped = products.reduce((acc, item) => {
    const cat = item.category || "Others";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        Loading menu...
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#fff" }}>
      <h1 style={{ textAlign: "center" }}>🍽️ Our Menu</h1>

      {Object.keys(grouped).map((category) => (
        <div key={category} style={{ marginBottom: "40px" }}>
          <h2
            style={{
              borderLeft: "5px solid #e63946",
              paddingLeft: "10px",
              marginBottom: "15px",
            }}
          >
            {category}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "15px",
            }}
          >
            {grouped[category].map((item) => (
              <div
                key={item._id}
                style={{
                  background: "#fff",
                  borderRadius: "10px",
                  overflow: "hidden",
                  boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
                }}
              >
                <div style={{ height: "140px", overflow: "hidden" }}>
                  <img
                    src={
                      item.image ||
                      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
                    }
                    alt={item.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div style={{ padding: "10px" }}>
                  <h3 style={{ margin: "5px 0" }}>{item.name}</h3>

                  <p style={{ fontSize: "12px", color: "#666" }}>
                    {item.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "10px",
                    }}
                  >
                    <strong>₦{item.price}</strong>

                    {/* ✅ FIXED BUTTON WITH FEEDBACK */}
                    <button
                      onClick={() => {
                        addToCart(item);
                        alert(`${item.name} added to cart`);
                      }}
                      style={{
                        background: "#e63946",
                        color: "#fff",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Menu;