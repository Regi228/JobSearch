import { useEffect, useState, useContext } from 'react';
import SearchBar from '../SearchBar';
import Filters from '../Filters';
import { CareerContext } from '../../services/CareerContext';
import { fetchCompanies } from '../../services/API';
import TabbedResultContainer from '../TabbedResultContainer';
import { jobFilterObject } from '../../utils/filterObjects';

export default function ExploreSearch() {
  const { careers } = useContext(CareerContext);
  const [filteredDataObj, setFilteredDataObj] = useState({
    jobs: [],
    companies: []
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // TODO: implement API to grab initial results
  useEffect(async () => {
    const companiesFromAPI = await fetchCompanies();
    setFilteredDataObj({
      jobs: careers,
      companies: companiesFromAPI
    });
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    const filteredJobs = careers.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
    setSearchTerm(searchTerm);
    setFilteredDataObj((prevState) => ({
      ...prevState,
      jobs: filteredJobs
    }));
  }

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setFilteredDataObj({...filteredDataObj, jobs: careers});
    } else {
      const filteredJobs = careers.filter(job => job[filterType].includes(choice));
      setFilteredDataObj({...filteredDataObj, jobs: filteredJobs});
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
        filterObject={jobFilterObject} />
      {/* Search Results */}
      <TabbedResultContainer 
        key={filteredDataObj.jobs} // Required to re-render child component, child won't re-render if only props change but will if key changes
        dataObj={filteredDataObj} />
    </div>
  )
}
