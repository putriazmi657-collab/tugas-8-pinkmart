
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";
import useProducts from "../hooks/useProducts";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );
  const [sortBy, setSortBy] = useState(
    searchParams.get("sortBy") || "title"
  );
  const [order, setOrder] = useState(
    searchParams.get("order") || "asc"
  );
  const [page, setPage] = useState(
    Math.max(1, Number(searchParams.get("page")) || 1)
  );

  const limit = 12;

  function updateURL(values) {
    const params = new URLSearchParams(searchParams);

    Object.entries(values).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    setSearchParams(params);
  }

  const { products, total, categories, loading, error } = useProducts({
    search,
    category,
    limit,
    skip: (page - 1) * limit,
    sortBy,
    order,
  });

  const totalPages = Math.max(1, Math.ceil(total / limit));

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
    updateURL({ search: value, page: null });
  }

  function handleCategory(value) {
    setCategory(value);
    setPage(1);
    updateURL({ category: value, page: null });
  }

  function handleSort(value) {
    setSortBy(value);
    setPage(1);
    updateURL({ sortBy: value, page: null });
  }

  function handleOrder(value) {
    setOrder(value);
    setPage(1);
    updateURL({ order: value, page: null });
  }

  function handlePage(value) {
    setPage(value);
    updateURL({ page: value === 1 ? null : value });
  }

  return (
    <main className="home-page">
      <section className="hero">
        <p className="hero-label">WELCOME TO PINKMART</p>
        <h1>Temukan Produk Favoritmu!</h1>
        <p>Belanja lebih mudah dengan pilihan produk terbaik.</p>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <h2>Katalog Produk</h2>
          <p>Temukan barang yang kamu butuhkan.</p>
        </div>

        <SearchBar search={search} setSearch={handleSearch} />

        <FilterBar
          categories={categories}
          category={category}
          setCategory={handleCategory}
          sortBy={sortBy}
          setSortBy={handleSort}
          order={order}
          setOrder={handleOrder}
        />

        {loading && <Loading />}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="empty-message">Produk tidak ditemukan.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <Pagination
              page={page}
              totalPages={totalPages}
              setPage={handlePage}
            />
          </>
        )}
      </section>
    </main>
  );
}

export default Home;
