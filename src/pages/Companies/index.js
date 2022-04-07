import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import debounce from 'lodash/debounce';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddEntityButton from '../../components/AddEntityButton';
import ResultContainer from '../../components/ResultContainer';
import { getCompanies } from '../../services/API';

const PLACE_HOLDER = 'Search Companies...';
const ENTITY = 'Company';
const RESULT_CONTAINER_TYPE = 'company';

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  function handleAddClick() {
    navigate('/companies/new');
  }
  return (
    <section className='mr-20'>
      <DashboardHeader headerText='Companies' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={handleSearchChange}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
        <AddEntityButton 
          entity={ ENTITY }
          handleClick={handleAddClick} />
      </div>
      <ResultContainer
        results={companies}
        loading={loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}