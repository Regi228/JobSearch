import { useEffect, useState, useContext } from 'react';
import SearchBar from '../SearchBar';
import Filters from '../Filters';
import ResultContainer from '../ResultContainer';
import { CareerContext } from '../../services/CareerContext';
import { CompanyContext } from '../../services/CompanyContext';
import searchWhite from '../../assets/images/search-white.webp';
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
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // TODO: implement API to grab initial results
  useEffect(() => {
    setFilteredJobs(careers);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    const filteredJobs = careers.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredJobs(filteredJobs);
  }

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setFilteredJobs(careers);
    } else {
      const filteredJobs = careers.filter(job => job[filterType].includes(choice));
      setFilteredJobs(filteredJobs);
    }
  }
  
  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <div className='flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-340 mx-auto -mt-16 relative'>
      <div className="flex items-center justify-evenly p-4 mb-30 h-24 w-135 xs:w-160 lg:h-36 lg:w-210 bg-white border-solid border-2 border-lightGray rounded-2xl">
        <div className="h-16 w-16 lg:h-24 lg:w-24 xs:ml-6 mr-10 bg-blue rounded-full flex justify-center items-center">
          <img
            src={searchWhite}
            alt="search icon"
            className='h-5/6'/>
        </div>
        <SearchBar 
          handleSearchChange={handleSearchChange}
          placeholder='Search for companies or jobs...' />
      </div>
      {/* Filters */}
      <Filters 
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      {/* Search Results */}
      <ResultContainer
        header={'Jobs'}
        results={filteredJobs}
        type={'job'} />
      <ResultContainer
        header={'Companies'}
        results={companies}
        type={'company'} />
    </div>
  )
}
