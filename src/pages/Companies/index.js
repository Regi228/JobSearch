import { useState } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import ResultContainer from '../../features/ResultContainer';
import Filters from '../../features/Filters';
import { useGetCompanies } from '../../hooks/queries/useGetCompanies';

const RESULT_CONTAINER_TYPE = 'companies';

export default function Companies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [page] = useState(1);

  const { companies, loading } = useGetCompanies({ count: 5, page });


  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Companies' />
      <Filters 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        marginBottom='10'
      />
      <ResultContainer
        results={companies}
        loading={loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}