import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getSweets,
  addSweet,
  updateSweet,
  deleteSweet,
} from "../api/sweets";

export default function AdminPanel() {
  const [sweets, setSweets] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [editingId, setEditingId] = useState(null);

  const fetchSweets = async () => {
    const res = await getSweets();
    
    setSweets(res.data);
    console.log(res.data)
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateSweet(editingId, form);
      toast.success("Sweet updated successfully 🍬");

      setEditingId(null);
    } else {
      await addSweet(form);
      toast.success("Sweet added successfully 🍭");

    }
    setForm({ name: "", category: "", price: "", quantity: "" });
    fetchSweets();
  };

  const handleEdit = (sweet) => {
    setForm({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity,
    });
    setEditingId(sweet.id);
  };

  const handleDelete = async (id) => {
    await deleteSweet(id);
    toast.success("Sweet deleted 🗑️");

    fetchSweets();
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-pink-50 to-pink-200 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-pink-700 mb-6 text-center">
          🛠 Admin Panel
        </h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Sweet Name"
            className="border rounded px-3 py-2 focus:ring focus:ring-pink-300"
            required
          />
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
            className="border rounded px-3 py-2 focus:ring focus:ring-pink-300"
            required
          />
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            className="border rounded px-3 py-2 focus:ring focus:ring-pink-300"
            required
          />
          <input
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange}
            placeholder="Quantity"
            className="border rounded px-3 py-2 focus:ring focus:ring-pink-300"
            required
          />
          <button
            type="submit"
            className="md:col-span-2 bg-pink-600 text-white py-2 rounded hover:bg-pink-700 transition"
          >
            {editingId ? "Update Sweet" : "Add Sweet"}
          </button>
        </form>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-pink-100 text-pink-700">
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Category</th>
                <th className="border px-4 py-2">Price</th>
                <th className="border px-4 py-2">Quantity</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sweets.map((sweet) => (
                <tr key={sweet.id} className="hover:bg-pink-50">
                  <td className="border px-4 py-2">{sweet.name}</td>
                  <td className="border px-4 py-2">{sweet.category}</td>
                  <td className="border px-4 py-2">₹{sweet.price}</td>
                  <td className="border px-4 py-2">{sweet.quantity}</td>
                  <td className="border px-4 py-2 space-x-2">
                    <button
                      onClick={() => handleEdit(sweet)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(sweet.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {sweets.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center text-gray-500 py-4"
                  >
                    No sweets available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}