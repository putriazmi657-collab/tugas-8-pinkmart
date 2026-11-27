import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useProductContext } from "../context/ProductContext";

function Favorites() {
  const { favorites } = useProductContext();

  return (
    <main className="favorites-page">
      <section className="page-heading">
        <h1>Produk Favorit</h1>
        <p>Kumpulan produk yang kamu sukai.</p>
      </section>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>Belum Ada Produk Favorit</h2>
          <p>Yuk, temukan produk yang kamu suka!</p>
          <Link to="/">Jelajahi Produk</Link>
        </div>
      ) : (
        <div className="product-grid">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Favorites;