import { useState, useEffect, useCallback } from 'react';
import debounce from 'lodash/debounce';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddEntityButton from '../../components/AddEntityButton';
import ResultContainer from '../../components/ResultContainer';
import { getCompanies } from '../../services/API';
import * as ROUTES from '../../routes';

const PLACE_HOLDER = 'Search Companies...';
const ENTITY = 'Company';
const RESULT_CONTAINER_TYPE = 'company';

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
  function handleSearchChange( searchTerm ) {
    setSearchTerm( searchTerm );
    setLoading(true);
    debounceSearchTermFunction( searchTerm );
  }

  /* Debounce functions will wait until user stops typing to send API call */
  const debounceSearchTermFunction = useCallback(
    debounce( handleDebounce, 300 ),
    []
  );

  async function handleDebounce( searchTerm ) {
    const companiesFromAPI = await getCompanies(searchTerm, null, 20);
    setCompanies(companiesFromAPI);
    setLoading(false);
  }

  return (
    <section className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
      <DashboardHeader headerText='Companies' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={handleSearchChange}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
        <AddEntityButton 
          entity={ ENTITY }
          route={ROUTES.addCompany} />
      </div>
      <ResultContainer
        results={companies}
        loading={loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}