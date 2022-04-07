import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import debounce from 'lodash/debounce';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddEntityButton from '../../components/AddEntityButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { getJobs } from '../../services/API';
import { jobFilterObject } from '../../utils/filterObjects';

const PLACE_HOLDER = 'Search Careers...';
const ENTITY = 'Career';
const RESULT_CONTAINER_TYPE = 'job';

export default function Careers() {
  const [careers, setCareers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(async () => {
    const careersFromAPI = await getJobs(null, null, 100);
    setCareers(careersFromAPI);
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
    const careersFromAPI = await getJobs(searchTerm, null, 100);
    setCareers(careersFromAPI);
    setLoading(false);
  }

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
    setCareers(careers);
  }

  function handleAddClick() {
    navigate('/careers/new');
  }

  return (
    <section className='mr-20'>
      <DashboardHeader headerText='Careers' />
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
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={jobFilterObject} />
      <ResultContainer
        results={careers}
        loading={loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}