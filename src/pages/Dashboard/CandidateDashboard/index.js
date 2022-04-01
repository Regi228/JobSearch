import Stats from '../../../components/Stats';
import { useEffect, useState, useContext } from 'react';
import Filters from '../../../components/Filters';
import ResultContainer from '../../../components/ResultContainer';
import { CareerContext } from '../../../services/CareerContext';
import { CompanyContext } from '../../../services/CompanyContext';
import API from '../../../services/axios';
import * as ROUTES from '../../../routes';

const filterObject = {
  'Location': [
    'Any',
    'Remote',
    'Tulsa, OK'
  ],
  'Specialty': [
    'Any',
    'Technology',
    'Sales & Biz Dev'
  ],
  'Listing Age': [
    'Any',
    'Last 7 days',
    'Last 14 days',
    'Last 30 days',
    'Last 90 days'
  ]
}

export default function CandidateDashboard() {
  const { careers } = useContext(CareerContext);
  const { companies } = useContext(CompanyContext);
  const [filteredCareers, setfilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchCompanies() {
    const { data } = await API.post(ROUTES.APIcompanies);
    console.log(data);
  }

  // TODO: implement API to grab initial results
  useEffect(() => {
    fetchCompanies();
    setfilteredCareers(careers);
    setLoading(false);
  }, []);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setfilteredCareers(careers);
    } else {
      const filteredCareers = careers.filter(career => career[filterType].includes(choice));
      setfilteredCareers(filteredCareers);
    }
  }
  
  const containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={headerStyles + 'mb-12'}>Recommended for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <Filters 
          handleFilterChange={handleFilterChange}
          filterObject={filterObject} />
        {/* Search Results */}
        <ResultContainer
          header={'Companies'}
          results={companies}
          type={'company'} />
        <ResultContainer
          header={'Jobs'}
          results={filteredCareers}
          type={'job'} />
      </div>
    </>
  )
}
