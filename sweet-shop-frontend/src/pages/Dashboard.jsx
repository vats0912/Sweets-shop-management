import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSweets } from "../api/sweets";
import SweetCard from "../components/SweetCard";
import SearchBar from "../components/SearchBar";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      getSweets()
        .then((res) => {
          setSweets(res.data);
          setFiltered(res.data);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const handleSearch = ({ name, category }) => {
  let results = sweets;

  if (name) {
    results = results.filter((s) =>
      s.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  if (category) {
    results = results.filter((s) => s.category === category);
  }

  setFiltered(results);
};


  const refresh = async () => {
    const res = await getSweets();
    setSweets(res.data);
    setFiltered(res.data);
  };

  // If not logged in, show login prompt
  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-pink-100 via-yellow-50 to-pink-200">
        <h2 className="text-2xl font-bold text-pink-700 mb-4">
          Please login to view sweets 🍬
        </h2>
        <button
          onClick={() => navigate("/login")}
          className="bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  // If logged in, show sweets
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-100 via-yellow-50 to-pink-200">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-pink-700 mb-6 text-center">
          🍬 Sweet Shop Dashboard
        </h1>

        <SearchBar onSearch={handleSearch} />

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-pink-600"></div>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">
            No sweets found. Try a different search.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
            {filtered.map((sweet) => (
              <SweetCard key={sweet.id} sweet={sweet} refresh={refresh} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}