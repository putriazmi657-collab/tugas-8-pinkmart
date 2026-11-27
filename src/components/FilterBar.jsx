function FilterBar({
  categories,
  category,
  setCategory,
  sortBy,
  setSortBy,
  order,
  setOrder,
}) {
  return (
    <div className="filter-container">
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="">Semua Kategori</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item.replaceAll("-", " ")}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
      >
        <option value="title">Nama Produk</option>
        <option value="price">Harga</option>
      </select>

      <select
        value={order}
        onChange={(event) => setOrder(event.target.value)}
      >
        <option value="asc">Naik</option>
        <option value="desc">Turun</option>
      </select>
    </div>
  );
}

export default FilterBar;