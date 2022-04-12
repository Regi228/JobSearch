import { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import LoadingSpinner from '../../../components/LoadingSpinner';
import SearchBar from '../../../components/SearchBar';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import Stats from '../../../components/Stats';
import { getCompanies, getJobs } from '../../../services/API';
import { CandidateContext } from '../../../services/CandidateContext';
import { jobFilterObject } from '../../../utils/filterObjects';
import { candidateFilterObject } from '../../../utils/filterObjects';
import useLocationChange, { clearPersistedState } from '../../../hooks/useLocationChange';
import createPersistedState from 'use-persisted-state';
const useActiveTabState = createPersistedState('activeTab');

function renderFilters( activeTab, handleFilterChange ) {
  if ( activeTab === 'jobs' || activeTab === 'candidates' ) {
    const filterObject = activeTab === 'jobs' ? jobFilterObject : candidateFilterObject;
    return (
      <Filters 
        handleFilterChange={handleFilterChange}
        marginBottom='10'
        filterObject={filterObject}
      />
    )
  } else {
    return null;
  }
}
export default function CoordinatorDashboard({ userType }) {
  useLocationChange(() => clearPersistedState('activeTab')); // Clear activeTab when route changes
  const { candidates } = useContext(CandidateContext);
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    candidates: [],
  });
  const [activeTab, setActiveTab] = useActiveTabState('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDataObj, setFilteredDataObj] = useState({
    jobs: [],
    companies: [],
    candidates: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  /* API CALL */
  useEffect(async () => {
    // TODO: API: Get data from API
    const companiesFromAPI = await getCompanies();
    const jobsFromAPI = await getJobs();
    setDataObj({
      jobs: jobsFromAPI,
      companies: companiesFromAPI,
      candidates: candidates,
    });
    setFilteredDataObj({
      jobs: jobsFromAPI,
      companies: companiesFromAPI,
      candidates: candidates,
    });
    setIsLoading(false);
  }, []);

  /* FILTER RESULTS BY SEARCH TERM ON TAB OR SEARCH TERM CHANGE */
  useEffect(() => {
    // Set dataObj based on activeTab
    if ( activeTab === 'candidates' ) {
      // Filter candidates where search term is found in first name or last name
      const filteredCandidates = candidates.filter(candidate => ( 
        candidate.firstName.toLowerCase().includes(searchTerm.toLowerCase()) 
          || 
        candidate.lastName.toLowerCase().includes(searchTerm.toLowerCase()) 
      ));

      setFilteredDataObj({...dataObj, candidates: filteredCandidates});

    } else if ( activeTab === 'jobs' ) {
      // Filter jobs where search term is found in title
      const filteredJobs = dataObj.jobs.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
      
      setFilteredDataObj({...dataObj, jobs: filteredJobs});

    } else {
      // Filter companies where search term is found in name
      const filteredCompanies = dataObj.companies.filter(company => company.name.toLowerCase().includes(searchTerm.toLowerCase()));
      setFilteredDataObj({...dataObj, companies: filteredCompanies});

    }
  }, [searchTerm, activeTab]);
  
  /* CLEAR SEARCH TERM ON TAB SWITCH */
  useEffect(() => {
    setSearchTerm('');
  }, [activeTab]);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setDataObj({...dataObj, jobs: dataObj.jobs});
    } else {
      const filteredJobs = dataObj.jobs.filter(job => job[filterType].includes(choice));
      setDataObj({...filteredDataObj, jobs: filteredJobs});
    }
  }

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if ( isLoading ) { 
    return <LoadingSpinner /> 
  }

  return (
    <>
      <Stats 
        headerStyles={headerStyles} 
        userType={userType}
      />
      {/* Filters */}
      <div className='w-full mb-10'>
        <SearchBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          placeholder={`Search for ${activeTab}...`}
          marginBottom='14' />
        { renderFilters( activeTab, handleFilterChange ) }
      </div>
      <div className={containerStyles}>
        <TabbedResultContainer 
          key={filteredDataObj}
          dataObj={filteredDataObj}
          activeTab={activeTab}
          setActiveTab={setActiveTab} />
      </div>
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}