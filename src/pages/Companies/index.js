import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddButton from '../../components/AddButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CompanyContext } from '../../services/CompanyContext';

const filterObject = {
  'Location': [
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

const PLACE_HOLDER = 'Search Companies...';
const ENTITY = 'Company';
const RESULT_CONTAINER_TYPE = 'company';

export default function Companies() {
  const [filteredCompanies, setfilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { companies } = useContext(CompanyContext);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('API call to get  companies'); // TODO: API: get companies
    setfilteredCompanies(companies);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    console.log(searchTerm)
  }

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  function handleAddClick() {
    navigate('/companies/new');
  }

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <section>
      <DashboardHeader headerText='Companies' />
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
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCompanies}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}