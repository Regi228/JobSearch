import Stats from '../../../components/Stats';
import { useEffect, useState, useContext } from 'react';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Filters from '../../../components/Filters';
import SearchBar from '../../../components/SearchBar';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import { CareerContext } from '../../../services/CareerContext';
import { CompanyContext } from '../../../services/CompanyContext';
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

function renderFilters( activeTab, handleFilterChange ) {
  if ( activeTab === 'jobs' ) {
    return (
      <Filters 
        handleFilterChange={handleFilterChange}
        marginBottom='10'
        filterType='jobs'
      />
    )
  } else {
    return null;
  }
}

export default function CandidateDashboard() {
  const { careers } = useContext(CareerContext);
  const { companies } = useContext(CompanyContext);
  /* STATE */
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: []
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('jobs');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: API: Get data from API
    setTimeout(() => { // TODO: API: Remove when API is implemented
      setDataObj({
        jobs: careers,
        companies: companies
      });
      setLoading(false);
    }, 250);
  }, []);

  /* FILTER RESULTS BY SEARCH TERM ON TAB OR SEARCH TERM CHANGE */
  useEffect(() => {
    // Set dataObj based on activeTab
    if ( activeTab === 'jobs' ) {
      // Filter jobs where search term is found in title
      const filteredJobs = careers.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
        
      setDataObj({...dataObj, jobs: filteredJobs});
  
    } else {
      // Filter companies where search term is found in name
      const filteredCompanies = companies.filter(company => company.name.toLowerCase().includes(searchTerm.toLowerCase()));
      console.log(filteredCompanies);
      setDataObj({...dataObj, companies: filteredCompanies});
  
    }
  }, [searchTerm]);
  
  /* CLEAR SEARCH TERM ON TAB SWITCH */
  useEffect(() => {
    setSearchTerm('');
  }, [activeTab]);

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
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <LoadingSpinner />
  }
  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={headerStyles + 'mb-16'}>Recommended for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <div className='w-full mb-10'>
          <SearchBar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            placeholder={`Search for ${activeTab}...`}
            marginBottom='14' />
          { renderFilters( activeTab, handleFilterChange ) }
        </div>
        <Filters 
          handleFilterChange={handleFilterChange}
          filterObject={filterObject} />
        {/* Search Results */}
        <TabbedResultContainer 
          key={dataObj.jobs} // Required to re-render child component, child won't re-render if only props change but will if key changes
          dataObj={dataObj}
          activeTab={activeTab}
          setParentActiveTabState={setActiveTab} />
      </div>
    </>
  )
}
