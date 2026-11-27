function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="pagination">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Sebelumnya
      </button>

      <span>
        Halaman {page} dari {totalPages}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
      >
        Berikutnya
      </button>
    </div>
  );
}

export default Pagination;