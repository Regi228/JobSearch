import { useState, useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import ResultContainer from '../../components/ResultContainer';
import Filters from '../../components/Filters';
import { getCompanies } from '../../services/API';

const RESULT_CONTAINER_TYPE = 'companies';

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  /* INITIAL FETCH */
  useEffect(async () => {
    const companiesFromAPI = await getCompanies(null, null, 20);
    setCompanies(companiesFromAPI);
    setLoading(false);
  }, []);

  /* EVENT HANDLERS */
  function handleSearchClick() {
    setLoading(true);
  }

  console.log('companies', companies);
  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Companies' />
      <Filters 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearchClick={handleSearchClick}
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