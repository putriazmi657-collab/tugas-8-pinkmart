
import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Favorites from "./pages/Favorites";
import Reviews from "./pages/Reviews";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <footer className="footer">
        <p>© 2026 PinkMart. All Rights Reserved.</p>
      </footer>
    </>
  );
}

function NotFound() {
  return (
    <main className="page-heading">
      <h1>Halaman Tidak Ditemukan</h1>
      <p>Maaf, halaman yang kamu cari tidak tersedia.</p>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="produk/:id" element={<ProductDetail />} />
        <Route path="favorit" element={<Favorites />} />
        <Route path="ulasan" element={<Reviews />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
