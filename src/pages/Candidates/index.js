import { useState, useEffect } from 'react';
import {  Navigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddEntityButton from '../../components/AddEntityButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import {
  candidateFilterObject,
  defaultCandidateFilterState as defaultFilterState,
  buildSearchFilters
} from '../../utils/filterObjects';
import { getCandidates } from '../../services/API';
import AuthService from '../../services/auth';
import * as ROUTES from '../../routes';

const PLACE_HOLDER = 'Search Candidates...';
const ENTITY = 'Candidate';
const RESULT_CONTAINER_TYPE = 'candidate';

export default function Candidates() {
  // Redirect if userRole is 'candidate', candidates should not be able to see other candidates
  const { role } = AuthService.getProfile();
  if (role === 'candidate') {
    return <Navigate to='/' />
  }

  const [dataObj, setDataObj] = useState({
    candidates: [],
    loading: true,
  });
  const [filterObject, setFilterObject] = useState(defaultFilterState); 

  useEffect(async () => {
    if ( dataObj.loading ) {
      const searchFilters = buildSearchFilters(filterObject);
      const candidatesFromAPI = await getCandidates(searchFilters);
      setDataObj({
        candidates: candidatesFromAPI || [],
        loading: false,
      })
    }
  }, [dataObj.loading]);

  function handleSearchChange(searchTerm) {
    setDataObj({ ...dataObj, loading: true });
    setFilterObject({
      ...filterObject,
      'firstname': searchTerm
    });
  }

  async function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    setFilterObject({
      ...filterObject,
      [filterType]: choice
    });
    setDataObj({ ...dataObj, loading: true });
  }

  return (
    <section className='mr-20'>
      <DashboardHeader headerText='Candidates' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          searchTerm={dataObj.firstname}
          setSearchTerm={handleSearchChange}
          placeholder={ PLACE_HOLDER }
          additionalStyles='mr-14 mt-2' />
        <AddEntityButton 
          entity={ ENTITY }
          route={ROUTES.addCandidate}
        />
      </div>
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={candidateFilterObject} />
      <ResultContainer
        results={dataObj.candidates}
        loading={dataObj.loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}