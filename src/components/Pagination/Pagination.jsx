import "./Pagination.css";

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const maxPage = Math.min(totalPages, 500);
  if (maxPage <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← Prev
      </button>

      <span className="pagination-info">
        Page <strong>{currentPage}</strong> of <strong>{maxPage}</strong>
      </span>

      <button
        className="pagination-btn"
        disabled={currentPage >= maxPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next →
      </button>
    </div>
  );
};
