import { Link } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";

function ProductCard({ product }) {
  const {
    toggleFavorite,
    isFavorite,
    addToCart,
  } = useProductContext();

  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>{product.title}</h3>

        <p className="product-price">
          ${product.price}
        </p>

        <div className="product-actions">
          <Link
            to={`/produk/${product.id}`}
            className="detail-button"
          >
            Lihat Detail
          </Link>

          <button
            className="favorite-button"
            onClick={() => toggleFavorite(product)}
          >
            {isFavorite(product.id) ? "♥" : "♡"}
          </button>
        </div>

        <button
  className="add-cart-button"
  onClick={() => addToCart(product)}
  title="Tambah ke Keranjang"
  aria-label="Tambah ke Keranjang"
>
  <span className="white-cart">🛒</span>
</button>
      </div>
    </div>
  );
}

export default ProductCard;