export default function Pagination({ currentPage, totalPages, onPrevious, onNext }) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <div className="pagination">
      <button className="button" type="button" disabled={currentPage <= 1} onClick={onPrevious}>
        Previous
      </button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <button className="button" type="button" disabled={currentPage >= totalPages} onClick={onNext}>
        Next
      </button>
    </div>
  )
}
