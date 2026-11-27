
const API_URL = "https://dummyjson.com";

export async function getProducts({
  search = "",
  category = "",
  limit = 12,
  skip = 0,
  sortBy = "title",
  order = "asc",
} = {}) {
  let url = `${API_URL}/products`;

  if (search) {
    url += "/search";
  } else if (category) {
    url += `/category/${encodeURIComponent(category)}`;
  }

  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
    sortBy,
    order,
  });

  if (search) {
    params.set("q", search);
  }

  const response = await fetch(`${url}?${params}`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data produk.");
  }

  return response.json();
}

export async function getProductById(id) {
  const response = await fetch(`${API_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Produk tidak ditemukan.");
  }

  return response.json();
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error("Gagal mengambil kategori.");
  }

  return response.json();
}
