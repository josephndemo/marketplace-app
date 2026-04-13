import { useState } from "react";
import { addListing } from "../firebase/firestore";

export default function CreateListing() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addListing(form);
    alert("Listing created!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4">
      <input
        placeholder="Title"
        className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Price"
        className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <textarea
        placeholder="Description"
        className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button className="bg-green-500 text-white px-4 py-2">
        Post Listing
      </button>
    </form>
  );
}