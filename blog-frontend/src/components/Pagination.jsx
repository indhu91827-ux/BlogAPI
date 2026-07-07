export default function Pagination({
  page,
  setPage,
}) {
  return (
    <div className="flex justify-center gap-5 mt-6">

      <button
        className="bg-gray-300 px-4 py-2 rounded"
        disabled={page === 1}
        onClick={() =>
          setPage(page - 1)
        }
      >
        Previous
      </button>

      <span className="font-bold">
        Page {page}
      </span>

      <button
        className="bg-gray-300 px-4 py-2 rounded"
        onClick={() =>
          setPage(page + 1)
        }
      >
        Next
      </button>

    </div>
  );
}