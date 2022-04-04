import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddButton from '../../components/AddButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { fetchJobs } from '../../services/API';
import { jobFilterObject } from '../../utils/filterObjects';
import LoadingSpinner from '../../components/LoadingSpinner';

const PLACE_HOLDER = 'Search Careers...';
const ENTITY = 'Career';
const RESULT_CONTAINER_TYPE = 'job';

export default function Careers() {
  const [careers, setCareers] = useState([]);
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(async () => {
    const careersFromAPI = await fetchJobs(null, null, 100);
    setfilteredCareers(careersFromAPI);
    setCareers(careersFromAPI);
  }, []);

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
    setCareers(careers);
  }

  function handleAddClick() {
    navigate('/careers/new');
  }

  if (careers.length === 0) {
    return <LoadingSpinner />;
  }
  return (
    <section>
      <DashboardHeader headerText='Careers' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
        <AddButton 
          entity={ ENTITY }
          handleClick={handleAddClick} />
      </div>
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={jobFilterObject} />
      <ResultContainer
        results={filteredCareers}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}