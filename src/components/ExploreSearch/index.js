import { useEffect, useState, useContext } from 'react';
import SearchBar from '../SearchBar';
import Filters from '../Filters';
import { CareerContext } from '../../services/CareerContext';
import { CompanyContext } from '../../services/CompanyContext';
import TabbedResultContainer from '../TabbedResultContainer';
// TODO: import API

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

export default function ExploreSearch() {
  const { careers } = useContext(CareerContext);
  const { companies } = useContext(CompanyContext);
  const [dataObj, setDataObj] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // TODO: implement API to grab initial results
  useEffect(() => {
    setDataObj({
      jobs: careers,
      companies: companies
    });
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    const filteredJobs = careers.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
    setSearchTerm(searchTerm);
    setDataObj((prevState) => ({
      ...prevState,
      jobs: filteredJobs
    }));
  }

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setDataObj({...dataObj, jobs: careers});
    } else {
      const filteredJobs = careers.filter(job => job[filterType].includes(choice));
      setDataObj({...dataObj, jobs: filteredJobs});
    }
  }
  
  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <div className='flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-340 mx-auto -mt-16 relative'>
      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={handleSearchChange}
        marginBottom='30' />
      {/* Filters */}
      <Filters 
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      {/* Search Results */}
      <TabbedResultContainer 
        key={dataObj.jobs} // Required to re-render child component, child won't re-render if only props change but will if key changes
        dataObj={dataObj} />
    </div>
  )
}
