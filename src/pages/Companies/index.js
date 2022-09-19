import { useState } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import ResultContainer from '../../features/ResultContainer';
import Filters from '../../features/Filters';
import { useGetCompanies } from '../../hooks/queries/useGetCompanies';

const RESULT_CONTAINER_TYPE = 'companies';
const ITEMS_PER_PAGE = 5;

export default function Companies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  const { companies, total, loading } = useGetCompanies({ count: ITEMS_PER_PAGE, page, filterKey: 'name', filterValue: searchTerm });
  
  let startCount = (page - 1) * ITEMS_PER_PAGE + 1;
  let endCount = startCount + ITEMS_PER_PAGE - 1;

  if ( endCount > total ) {
    endCount = total;
  }

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1);
  }

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Companies' />
      <Filters 
        searchTerm={searchTerm}
        setSearchTerm={handleSearch}
        marginBottom='10'
      />
      <ResultContainer
        results={companies}
        loading={loading}
        type={ RESULT_CONTAINER_TYPE }
      />
      <nav className="flex flex-col space-y-4 items-center justify-center py-6 max-w-400" aria-label="Pagination">
        
        <div className="flex-1 flex justify-end">
          {total !== 0 && <button
            className={`${
              page === 1 && 'disabled:opacity-50 disabled:bg-gray-500 disabled:border-none disabled:text-white cursor-not-allowed'
            }  ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
            disabled={page === 1}
            onClick={() => setPage(prevPage => prevPage - 1)}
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
                    page === pageNumber && 'bg-royalBlue text-white'
                  } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
                  onClick={() => setPage()}
                >
                  {pageNumber}
                </button>
              )})) : (
            <>
              <button
                key={1}
                className={`${
                  page === 1 && 'bg-royalBlue text-white'
                } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
                onClick={() => setPage(1)}
              >
                {1}
              </button>

              {page > 3 && (
                <span className='ml-3 flex items-center justify-center text-lg border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md'>...</span>
              )}

              {page > 2 && (
                <button
                  key={page - 1}
                  className={`${
                    page === page - 1 && 'bg-royalBlue text-white'
                  } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
                  onClick={() => setPage(page - 1)}
                >
                  {page - 1}
                </button>
              )}

              {page !== 1 && page !== totalPages && <button
                key={page}
                className={`${
                  page === page && 'bg-royalBlue text-white'
                } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
                onClick={() => setPage(page)}
              >
                {page}
              </button>
              }

              {page < totalPages - 1 && (
                <button
                  key={page + 1}
                  className={`${
                    page === page + 1 && 'bg-royalBlue text-white'
                  } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
                  onClick={() => setPage(page + 1)}
                >
                  {page + 1}
                </button>
              )}

              {page < totalPages - 2 && (
                <span className='flex items-center justify-center ml-3 text-lg border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md'>...</span>
              )}

              <button
                key={totalPages}
                className={`${
                  page === totalPages && 'bg-royalBlue text-white'
                } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
                onClick={() => setPage(totalPages)}
              >
                {totalPages}
              </button>
            </>
                
          ) 
          }
          {total !== 0 && <button
            className={`${
              page === totalPages && 'disabled:opacity-50 disabled:bg-gray-500 disabled:border-none disabled:text-white cursor-not-allowed'
            } ml-3 border-royalBlue border-2 text-royalBlue h-16 w-16 px-2 py-2 rounded-md`}
            disabled={page === totalPages}
            onClick={() => setPage(prevPage => prevPage + 1)}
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
    </section>
  )
}