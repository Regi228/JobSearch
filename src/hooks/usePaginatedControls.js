import { usePagination } from './usePagination'

export const usePaginatedControls = ({ total, page, setPage, itemsPerPage, loading, prefetchFunc }) => {
  const { totalPages, nextPage, prevPage, startCount, endCount } = usePagination({ total, itemsPerPage, page, setPage })

  const navStyles = 'flex flex-col space-y-4 items-center justify-center py-6 max-w-400';
  const buttonStyles = 'ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md'
  const activeButtonStyles = 'bg-royalBlue text-white'
  const disabledButtonStyles = 'disabled:opacity-50 disabled:bg-gray-500 disabled:border-none disabled:text-white cursor-not-allowed'
  const ellipsisStyles = 'ml-3 flex items-center justify-center text-lg border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md'

  const PaginatedControls = () => (
    <nav 
      className={navStyles} 
      aria-label="Pagination"
    >
      <div className="flex-1 flex justify-end">
        {total !== 0 && <button
          className={`${
            page === 1 && `${disabledButtonStyles}`
          }  ${buttonStyles}`}
          disabled={page === 1}
          onClick={prevPage}
          onMouseOver={() => {
            prefetchFunc?.(page - 1)
          }}
        >
          {'<'}
        </button>}
        {totalPages <= 5 ? (
          Array(totalPages).fill().map((_, index) => {
            const pageNumber = index + 1
            return (
              <button
                key={pageNumber}
                className={`${
                  page === pageNumber && `${activeButtonStyles}`
                } ${buttonStyles}`}
                onClick={() => setPage(pageNumber)}
                onMouseOver={() => {
                  prefetchFunc?.(pageNumber)
                }}
              >
                {pageNumber}
              </button>
            )})) : (
          <>
            <button
              key={1}
              className={`${
                page === 1 && `${activeButtonStyles}`
              } ${buttonStyles}`}
              onClick={() => setPage(1)}
              onMouseOver={() => {
                prefetchFunc?.(1)
              }}
            >
              {1}
            </button>

            {page > 3 && (
              <span className={ellipsisStyles}>...</span>
            )}

            {page > 2 && (
              <button
                key={page - 1}
                className={`${
                  page === page - 1 && `${activeButtonStyles}`
                } ${buttonStyles}`}
                onClick={() => setPage(page - 1)}
                onMouseOver={() => {
                  prefetchFunc?.(page - 1)
                }}
              >
                {page - 1}
              </button>
            )}

            {page !== 1 && page !== totalPages && <button
              key={page}
              className={`${
                page === page && `${activeButtonStyles}`
              } ${buttonStyles}`}
              onClick={() => setPage(page)}
              onMouseOver={() => {
                prefetchFunc?.(page)
              }}
            >
              {page}
            </button>
            }

            {page < totalPages - 1 && (
              <button
                key={page + 1}
                className={`${
                  page === page + 1 && `${activeButtonStyles}`
                } ${buttonStyles}`}
                onClick={() => setPage(page + 1)}
                onMouseOver={() => {
                  prefetchFunc?.(page + 1)
                }}
              >
                {page + 1}
              </button>
            )}

            {page < totalPages - 2 && (
              <span className={ellipsisStyles}>...</span>
            )}

            <button
              key={totalPages}
              className={`${
                page === totalPages && `${activeButtonStyles}`
              } ${buttonStyles}`}
              onClick={() => setPage(totalPages)}
              onMouseOver={() => {
                prefetchFunc?.(totalPages)
              }}
            >
              {totalPages}
            </button>
          </>   
                
        ) 
        }
        {total !== 0 && <button
          className={`${
            page === totalPages && `${disabledButtonStyles}`
          } ${buttonStyles}`}
          disabled={page === totalPages}
          onClick={nextPage}
          onMouseOver={() => {
            prefetchFunc?.(page + 1)
          }}
        >
          {'>'}
        </button>}
      </div>
      {!loading && <div>
        <p className="text-sm">
            Showing <span className="font-medium">{total === 0 ? 0 : startCount}</span> to{' '}
          <span className="font-medium">{endCount}</span> of{' '}
          <span className="font-medium">{total}</span> results
        </p>
      </div>
      }
    </nav>
  )

  return {
    PaginatedControls,
    page,
    setPage,
  }
}