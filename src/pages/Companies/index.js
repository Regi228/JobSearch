import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddButton from '../../components/AddButton';
import Filters from '../../components/Filters';
import LoadingSpinner from '../../components/LoadingSpinner';
import ResultContainer from '../../components/ResultContainer';
import API from '../../services/axios';
import * as ROUTES from '../../routes';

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
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* INITIAL FETCH */
  useEffect(async () => {
    const companiesFromAPI = await fetchCompanies();
    setCompanies(companiesFromAPI);
    setfilteredCompanies(companiesFromAPI);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    setSearchTerm(searchTerm);
    setfilteredCompanies(companies.filter(company => company.name.toLowerCase().includes(searchTerm.toLowerCase())));
  }

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  function handleAddClick() {
    navigate('/companies/new');
  }

  if (loading) {
    return <LoadingSpinner />;
  }
  return (
    <section>
      <DashboardHeader headerText='Companies' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={handleSearchChange}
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

async function fetchCompanies() {
  const { data } = await API.post(ROUTES.APIcompanies, {
    'filters': [
      {
        'key': 'name',
        'value': ''
      }
    ],
    'count': 5
  });
  return data.companies;
}