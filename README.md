✨ Features
🔐 Authentication
Google Sign-In (Firebase Auth)
Email authentication (optional extension)
Persistent user sessions
Secure logout
🛍️ Listings
Create new product listings
Upload images (Firebase Storage / URL support)
Fields include:
Title
Description
Price
Category
Location
🔎 Browse & Search
View all listings in a responsive grid
Search by keyword
Filter by category (extendable)
Clean card-based UI
📄 Listing Details
Full product information view
Seller information display
Contact seller button
📊 User Dashboard
View your own listings
Delete listings
(Optional: edit listings)
📱 Responsive Design
Mobile-first UI
Fully responsive grid layout
Modern Tailwind styling
🧰 Tech Stack
⚛️ React (Vite)
🎨 Tailwind CSS
🔥 Firebase Authentication
☁️ Firestore Database
📦 Firebase Storage (optional for images)
🧠 Zustand (state management)
🌐 React Router DOM
📁 Project Structure
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── ListingCard.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── CreateListing.jsx
│   ├── ListingDetails.jsx
│   ├── Dashboard.jsx
│
├── firebase/
│   ├── config.js
│   ├── auth.js
│   ├── firestore.js
│
├── hooks/
│   ├── useAuth.js
│
├── store/
│   ├── useStore.js
│
├── App.jsx
├── main.jsx
⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/marketplace-app.git
cd marketplace-app
2️⃣ Install dependencies
npm install
3️⃣ Setup Firebase

Create a Firebase project and enable:

Authentication (Google Sign-In)
Firestore Database
Storage (optional)

Then add your config:

// src/firebase/config.js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
4️⃣ Run development server
npm run dev
🔥 Firestore Data Model
📦 listings collection
{
  "title": "MacBook Pro M2",
  "description": "Lightly used laptop in great condition",
  "price": 1200,
  "category": "Electronics",
  "location": "New Jersey",
  "image": "image_url",
  "userId": "firebase_uid",
  "userEmail": "user@email.com",
  "createdAt": "timestamp"
}
🧠 Core App Flow
User logs in via Firebase Auth
User creates a listing
Listing is saved in Firestore
Homepage displays all listings
Users search and browse items
Clicking a listing opens details page
Users manage listings in dashboard
🚀 Future Improvements
💬 Real-time chat between buyers & sellers
❤️ Favorites / Wishlist system
📸 Multiple image uploads
📍 Location-based filtering
🔔 Notifications system
⚡ Pagination / Infinite scroll
💳 Payment integration (Stripe)
🚀 Deployment
Build project
npm run build
Deploy options
Vercel (recommended)
Firebase Hosting
Netlify
🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

👨‍💻 Author

Joseph Mokaya
Systems Analyst | Full-Stack Developer | Application Support Engineer