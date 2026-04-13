// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import CreateListing from "./pages/CreateListing";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/create" element={<CreateListing />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import useAuth from "./hooks/useAuth";

function App() {
  useAuth();

  return (
    // routes
  );
}