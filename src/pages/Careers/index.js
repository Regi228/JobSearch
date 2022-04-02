import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddButton from '../../components/AddButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CareerContext } from '../../services/CareerContext';
import { jobFilterObject } from '../../utils/filterObjects';

const PLACE_HOLDER = 'Search Careers...';
const ENTITY = 'Career';
const RESULT_CONTAINER_TYPE = 'job';

export default function Careers() {
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { careers } = useContext(CareerContext);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('API call to get  careers'); // TODO: API: get careers
    setfilteredCareers(careers);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    console.log(searchTerm)
  }

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  function handleAddClick() {
    navigate('/careers/new');
  }

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <section>
      <DashboardHeader headerText='Careers' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          handleSearchChange={handleSearchChange}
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