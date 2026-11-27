import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useProductContext } from "../context/ProductContext";
import Loading from "../components/Loading";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { toggleFavorite, isFavorite } = useProductContext();

  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || "Gagal mengambil detail produk.");
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <p className="error-message">{error}</p>;
  if (!product) return <p>Produk tidak ditemukan.</p>;

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        ← Kembali ke katalog
      </Link>

      <div className="detail-container">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="detail-image"
        />

        <div className="detail-info">
          <p className="product-category">{product.category}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>

          <h2>${product.price}</h2>
          <p>Rating: {product.rating} / 5</p>
          <p>Stok: {product.stock}</p>
          <p>Brand: {product.brand || "Tidak tersedia"}</p>

          <button
            className="favorite-button"
            onClick={() => toggleFavorite(product)}
          >
            {isFavorite(product.id)
              ? "♥ Hapus dari Favorit"
              : "♡ Tambah ke Favorit"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;