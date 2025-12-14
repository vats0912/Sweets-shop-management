import client from "../api/client";

export default function SweetCard({ sweet, refresh }) {
  const purchase = async () => {
    await client.post(`/inventory/${sweet.id}/purchase`, { qty: 1 });
    refresh();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center hover:scale-105 transition">
      <h3 className="text-lg font-semibold text-pink-700">{sweet.name}</h3>
      <p className="text-gray-600">{sweet.category}</p>
      <p className="text-gray-800 font-bold">₹{sweet.price}</p>
      <p className="text-sm text-gray-500">Stock: {sweet.quantity}</p>
      <button
        disabled={sweet.quantity === 0}
        onClick={purchase}
        className={`mt-3 px-4 py-2 rounded ${
          sweet.quantity === 0
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-pink-600 hover:bg-pink-700 text-white"
        }`}
      >
        {sweet.quantity === 0 ? "Out of Stock" : "Purchase"}
      </button>
    </div>
  );
}