import { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import LoadingSpinner from '../../../components/LoadingSpinner';
import SearchBar from '../../../components/SearchBar';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import Stats from '../../../components/Stats';
import API from '../../../services/axios';
import * as ROUTES from '../../../routes';
import { CandidateContext } from '../../../services/CandidateContext';
import { CareerContext } from '../../../services/CareerContext';
import { jobFilterObject } from '../../../utils/filterObjects';
import { candidateFilterObject } from '../../../utils/filterObjects';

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
  const { candidates } = useContext(CandidateContext);
  const { careers } = useContext(CareerContext);
  const [companies, setCompanies] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    candidates: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  /* API CALL */
  useEffect(async () => {
    // TODO: API: Get data from API
    const companiesFromAPI = await fetchCompanies();
    setCompanies(companiesFromAPI);
    setDataObj({
      jobs: careers,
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

      setDataObj({...dataObj, candidates: filteredCandidates});

    } else if ( activeTab === 'jobs' ) {
      // Filter jobs where search term is found in title
      const filteredJobs = careers.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
      
      setDataObj({...dataObj, jobs: filteredJobs});

    } else {
      // Filter companies where search term is found in name
      const filteredCompanies = companies.filter(company => company.name.toLowerCase().includes(searchTerm.toLowerCase()));
      setDataObj({...dataObj, companies: filteredCompanies});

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
      setDataObj({...dataObj, jobs: careers});
    } else {
      const filteredJobs = careers.filter(job => job[filterType].includes(choice));
      setDataObj({...dataObj, jobs: filteredJobs});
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
          key={dataObj}
          dataObj={dataObj}
          setParentActiveTabState={setActiveTab} />
      </div>
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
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