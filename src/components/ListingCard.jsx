export default function ListingCard({ item }) {
  return (
    <div className="border rounded p-3 shadow">
      <img src={item.image} className="h-40 w-full object-cover" />
      <h2 className="text-lg font-bold">{item.title}</h2>
      <p>${item.price}</p>
    </div>
  );
}