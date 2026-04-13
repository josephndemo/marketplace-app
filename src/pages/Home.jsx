import { useEffect, useState } from "react";
import { getListings } from "../firebase/firestore";
import ListingCard from "../components/ListingCard";

export default function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getListings().then(setItems);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {items.map(item => (
        <ListingCard key={item.id} item={item} />
      ))}
    </div>
  );
}