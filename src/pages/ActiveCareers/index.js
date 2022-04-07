import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddEntityButton from '../../components/AddEntityButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CareerContext } from '../../services/CareerContext';

const filterObject = {
  'Job Status': [
    'Any',
    'Open',
    'Closed'
  ],
  'Filter 1': [
    'Any',
    'Option 1',
    'Option 2'
  ],
  'Filter 2': [
    'Any',
    'Option 1',
    'Option 2'
  ],
  'Filter 3': [
    'Any',
    'Option 1',
    'Option 2'
  ],
}

const PLACE_HOLDER = 'Search Active Careers...';
const ENTITY = 'career';
const RESULT_CONTAINER_TYPE = 'job';

export default function ActiveCareers() {
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { careers } = useContext(CareerContext);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('API call to get company\'s active careers'); // TODO: API: get active careers
    const careersByCompany = careers.filter(career => career.company === 'Kum N Go');
    setfilteredCareers(careersByCompany);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    console.log(searchTerm)
  }

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  function handleAddClick() {
    navigate('/active-careers/new');
  }

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <section>
      <DashboardHeader headerText='Active Careers' />
      <div className='flex mt-16'>
        <SearchBar 
          handleSearchChange={handleSearchChange}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
        <AddEntityButton 
          entity={ ENTITY }
          handleClick={handleAddClick} />
      </div>
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCareers}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}