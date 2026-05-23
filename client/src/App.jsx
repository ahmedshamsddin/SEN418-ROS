import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CartOrder from "./pages/CartOrder";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import DataDisplay from "./pages/DataDisplay";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ManageMenu from "./pages/ManageMenu";
import Menu from "./pages/Menu";
import Register from "./pages/Register";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<CartOrder />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/manage-menu" element={<ProtectedRoute><ManageMenu /></ProtectedRoute>} />
          <Route path="/data" element={<ProtectedRoute><DataDisplay /></ProtectedRoute>} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
