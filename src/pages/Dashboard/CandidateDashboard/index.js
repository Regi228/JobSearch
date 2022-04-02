import Stats from '../../../components/Stats';
import { useEffect, useState, useContext } from 'react';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Filters from '../../../components/Filters';
import SearchBar from '../../../components/SearchBar';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import { CareerContext } from '../../../services/CareerContext';
// import { CompanyContext } from '../../../services/CompanyContext';
import API from '../../../services/axios';
import * as ROUTES from '../../../routes';
import { jobFilterObject } from '../../../utils/filterObjects';
// TODO: import API

export default function CandidateDashboard() {
  const { careers } = useContext(CareerContext);
  // const { companies } = useContext(CompanyContext);
  const [companies, setCompanies] = useState([]);
  /* STATE */
  const [filteredDataObj, setFilteredDataObj] = useState({
    jobs: [],
    companies: []
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('jobs');
  const [loading, setLoading] = useState(true);

  // TODO: implement API to grab initial results
  useEffect(async () => {
    const companiesFromAPI = await fetchCompanies();
    setCompanies(companiesFromAPI);
    setFilteredDataObj({
      jobs: careers,
      companies: companiesFromAPI
    });
    setLoading(false);
  }, []);

  /* FILTER RESULTS BY SEARCH TERM ON TAB OR SEARCH TERM CHANGE */
  useEffect(() => {
    // Set dataObj based on activeTab
    if ( activeTab === 'jobs' ) {
      // Filter jobs where search term is found in title
      const filteredJobs = careers.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
        
      setFilteredDataObj({...filteredDataObj, jobs: filteredJobs});
  
    } else {
      // Filter companies where search term is found in name
      const filteredCompanies = companies.filter(company => company.name.toLowerCase().includes(searchTerm.toLowerCase()));
      setFilteredDataObj({...filteredDataObj, companies: filteredCompanies});
  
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
      setFilteredDataObj({...filteredDataObj, jobs: careers});
    } else {
      const filteredJobs = careers.filter(job => job[filterType].includes(choice));
      setFilteredDataObj({...filteredDataObj, jobs: filteredJobs});
    }
  }
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';
  const h2Styles = headerStyles + 'mb-16';

  if (loading) {
    return <LoadingSpinner />
  }
  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={h2Styles}>Recommended for you</h2>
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
        {/* Search Results */}
        <TabbedResultContainer 
          key={filteredDataObj.jobs} // Required to re-render child component, child won't re-render if only props change but will if key changes
          dataObj={filteredDataObj}
          activeTab={activeTab}
          setParentActiveTabState={setActiveTab} />
      </div>
    </>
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

function renderFilters( activeTab, handleFilterChange ) {
  if ( activeTab === 'jobs' ) {
    return (
      <Filters 
        filterObject={jobFilterObject}
        handleFilterChange={handleFilterChange}
        marginBottom='10'
      />
    )
  } else {
    return null;
  }
}