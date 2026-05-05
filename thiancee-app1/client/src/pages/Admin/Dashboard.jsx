import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  deleteProduct,
  getCategories,
  createCategory,
  getOrders,
  updateOrderStatus,
} from "../../services/api";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);

  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const [categoryName, setCategoryName] = useState("");

  const loadData = async () => {
    try {
      const [p, c, o] = await Promise.all([
        getProducts(),
        getCategories(),
        getOrders(),
      ]);

      setProducts(Array.isArray(p) ? p : []);
      setCategories(Array.isArray(c) ? c : []);
      setOrders(Array.isArray(o) ? o : []);
    } catch (err) {
      console.error("LOAD ERROR:", err);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ FIXED ADD PRODUCT
  const handleAddProduct = async () => {
    try {
      if (!productForm.name || !productForm.price || !productForm.category) {
        alert("Please fill all required fields");
        return;
      }

      await createProduct(productForm);

      alert("✅ Product added successfully");

      setProductForm({
        name: "",
        price: "",
        description: "",
        image: "",
        category: "",
      });

      loadData();
    } catch (err) {
      console.error("PRODUCT ERROR:", err);
      alert("❌ Failed to add product");
    }
  };

  const handleAddCategory = async () => {
    if (!categoryName) return;

    try {
      await createCategory({ name: categoryName });
      setCategoryName("");
      loadData();
    } catch (err) {
      console.error("CATEGORY ERROR:", err);
    }
  };

  return (
    <div
      style={{
        padding: 20,
        background: "#0f172a",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <h1 style={{ marginBottom: 20 }}>
        🚀 Thiancee Online Control Center
      </h1>

      {/* ORDERS */}
      <section>
        <h2>📦 Live Orders</h2>

        {orders.length === 0 && <p>No orders yet</p>}

        {orders.map((o) => (
          <div
            key={o._id}
            style={{
              padding: 15,
              marginBottom: 10,
              background: o.status === "pending" ? "#7f1d1d" : "#1e293b",
              borderLeft:
                o.status === "pending"
                  ? "5px solid red"
                  : "5px solid green",
              borderRadius: 8,
            }}
          >
            <p>
              <b>{o.customer?.name || "Guest"}</b>
            </p>
            <p>₦{o.total}</p>
            <p>
              Status: <b>{o.status}</b>
            </p>

            {/* ✅ FIXED STATUS UPDATE */}
            <select
              value={o.status}
              onChange={async (e) => {
                await updateOrderStatus(o._id, e.target.value);
                loadData();
              }}
            >
              <option value="pending">pending</option>
              <option value="processing">processing</option>
              <option value="delivered">delivered</option>
            </select>
          </div>
        ))}
      </section>

      {/* PRODUCTS */}
      <section>
        <h2>🍔 Products</h2>

        <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
          <input
            placeholder="Name"
            value={productForm.name}
            onChange={(e) =>
              setProductForm({ ...productForm, name: e.target.value })
            }
          />
          <input
            placeholder="Price"
            value={productForm.price}
            onChange={(e) =>
              setProductForm({ ...productForm, price: e.target.value })
            }
          />
          <input
            placeholder="Image URL"
            value={productForm.image}
            onChange={(e) =>
              setProductForm({ ...productForm, image: e.target.value })
            }
          />
          <input
            placeholder="Category"
            value={productForm.category}
            onChange={(e) =>
              setProductForm({ ...productForm, category: e.target.value })
            }
          />

          <button onClick={handleAddProduct}>Add Product</button>
        </div>

        {/* CAROUSEL */}
        <div
          style={{
            display: "flex",
            overflowX: "auto",
            gap: 16,
            marginTop: 20,
            paddingBottom: 10,
          }}
        >
          {products.map((p) => (
            <div
              key={p._id}
              style={{
                minWidth: 200,
                background: "#1e293b",
                padding: 10,
                borderRadius: 10,
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: 120,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />
              <h4>{p.name}</h4>
              <p>₦{p.price}</p>

              <button onClick={() => deleteProduct(p._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section>
        <h2>📂 Categories</h2>

        <input
          placeholder="New category"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />
        <button onClick={handleAddCategory}>Add Category</button>

        <div style={{ marginTop: 10 }}>
          {categories.map((c) => (
            <span
              key={c._id}
              style={{
                marginRight: 10,
                padding: "5px 10px",
                background: "#334155",
                borderRadius: 6,
              }}
            >
              {c.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}