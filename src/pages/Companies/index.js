import { useState } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import ResultContainer from '../../features/ResultContainer';
import Filters from '../../features/Filters';
import { prefetchCompanies, useGetCompanies } from '../../hooks/queries/useGetCompanies';
import { usePaginatedControls } from '../../hooks/usePaginatedControls';

const RESULT_CONTAINER_TYPE = 'companies';
const ITEMS_PER_PAGE = 5;

export default function Companies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  const { companies, total, isLoading } = useGetCompanies({ count: ITEMS_PER_PAGE, page, filterKey: 'name', filterValue: searchTerm });

  const prefetchFunc = (page) => {
    prefetchCompanies({ filterValue: searchTerm, filterKey: 'name', count: ITEMS_PER_PAGE, page })
  }

  const { PaginatedControls } = usePaginatedControls({ total, page, setPage, itemsPerPage: ITEMS_PER_PAGE, isLoading, prefetchFunc });

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(1);
  }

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
        loading={isLoading}
        type={ RESULT_CONTAINER_TYPE }
      />
      <PaginatedControls />
    </section>
  )
}