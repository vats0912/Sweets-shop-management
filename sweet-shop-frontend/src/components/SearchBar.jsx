import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = () => {
    // Pass all filters to parent
    onSearch({ name, category });
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <input
        type="text"
        placeholder="Search by name..."
        className="flex-1 border rounded px-3 py-2 focus:ring focus:ring-pink-300"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border rounded px-3 py-2 focus:ring focus:ring-pink-300"
      >
        <option value="">All Sweet Categories</option>
        <option value="Traditional">Traditional</option>
        <option value="Modern">Modern</option>
        <option value="Food">Food</option>
      </select>


      <button
        onClick={handleSearch}
        className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
      >
        Search
      </button>

      {/* <button
  onClick={() => { setName(""); setCategory(""); onSearch({}); }}
  className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
>
  Reset
</button> */}

    </div>
  );
}