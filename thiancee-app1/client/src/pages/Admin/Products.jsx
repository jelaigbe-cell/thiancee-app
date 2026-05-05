import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  deleteProduct,
  updateProduct
} from "../../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: null
  });

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("description", form.description);
    if (form.image) formData.append("image", form.image);

    if (editingId) {
      await updateProduct(editingId, form);
      setEditingId(null);
    } else {
      await addProduct(formData);
    }

    setForm({
      name: "",
      price: "",
      category: "",
      description: "",
      image: null
    });

    fetchProducts();
  };

  const handleEdit = (p) => {
    setEditingId(p._id);
    setForm(p);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🍽️ Product Manager</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name}
          onChange={e => setForm({...form, name:e.target.value})} />

        <input placeholder="Price" value={form.price}
          onChange={e => setForm({...form, price:e.target.value})} />

        <input placeholder="Category" value={form.category}
          onChange={e => setForm({...form, category:e.target.value})} />

        <input placeholder="Description" value={form.description}
          onChange={e => setForm({...form, description:e.target.value})} />

        <input type="file"
          onChange={e => setForm({...form, image:e.target.files[0]})} />

        <button type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {products.map(p => (
        <div key={p._id}>
          <strong>{p.name}</strong> ₦{p.price}
          <button onClick={() => handleEdit(p)}>Edit</button>
          <button onClick={() => deleteProduct(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Products;