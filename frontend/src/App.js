import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    if (editId) {
      await axios.put(`http://localhost:5000/products/${editId}`, {
        name,
        price,
      });
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/products", {
        name,
        price,
      });
    }

    setName("");
    setPrice("");
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/products/${id}`);
    fetchProducts();
  };

  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price);
    setEditId(product.id);
  };

  return (
  <div className="container mt-5">
    <h2 className="text-center mb-4">Product List</h2>

    
    <div className="card p-4 mb-4 shadow">
      <div className="row">
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100" onClick={addProduct}>
            {editId ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>

   <div className="card p-3 shadow">
  <table className="table table-striped table-bordered text-center align-middle">
    
    <thead className="table-dark">
      <tr>
        <th style={{ width: "40%" }}>Name</th>
        <th style={{ width: "30%" }}>Price</th>
        <th style={{ width: "30%" }}>Actions</th>
      </tr>
    </thead>

    <tbody>
      {products.map((p) => (
        <tr key={p.id}>
          
          <td className="text-start ps-4">{p.name}</td>

          <td>₹{p.price}</td>

          <td>
            <div className="d-flex justify-content-center gap-2">
              <button
                className="btn btn-warning btn-sm"
                onClick={() => editProduct(p)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteProduct(p.id)}
              >
                Delete
              </button>
            </div>
          </td>

        </tr>
      ))}
    </tbody>

  </table>
</div>
  </div>
);
}
export default App;