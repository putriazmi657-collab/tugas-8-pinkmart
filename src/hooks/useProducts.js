import { useEffect, useState } from "react";
import { getProducts, getCategories } from "../services/productService";

export default function useProducts(options = {}) {
  const {
    search = "",
    category = "",
    limit = 12,
    skip = 0,
    sortBy = "title",
    order = "asc",
  } = options;

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts({
          search,
          category,
          limit,
          skip,
          sortBy,
          order,
        });

        setProducts(data.products || []);
        setTotal(data.total || 0);
      } catch (err) {
        setError(err.message || "Terjadi kesalahan.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [search, category, limit, skip, sortBy, order]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error("Gagal mengambil kategori:", err);
      }
    }

    fetchCategories();
  }, []);

  return {
    products,
    total,
    categories,
    loading,
    error,
  };
}