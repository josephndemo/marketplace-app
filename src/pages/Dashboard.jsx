import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import { getUserListings, deleteListing } from "../firebase/firestore";

export default function Dashboard() {
  const user = useStore((state) => state.user);
  const [listings, setListings] = useState([]);

  useEffect(() => {
    if (user) {
      getUserListings(user.uid).then(setListings);
    }
  }, [user]);

  const handleDelete = async (id) => {
    await deleteListing(id);
    setListings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Listings</h1>

      {listings.length === 0 ? (
        <p>No listings yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {listings.map((item) => (
            <div key={item.id} className="border p-3 rounded shadow">
              <img
                src={item.image || "https://via.placeholder.com/300"}
                className="h-40 w-full object-cover"
              />

              <h2 className="font-bold">{item.title}</h2>
              <p>${item.price}</p>

              <div className="flex gap-2 mt-2">
                <button className="bg-yellow-500 text-white px-2 py-1 rounded">
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}