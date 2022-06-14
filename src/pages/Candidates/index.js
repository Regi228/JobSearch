import { useState, useEffect } from 'react';
import {  Navigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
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
      console.log('searchFilters', searchFilters);
      const candidatesFromAPI = await getCandidates(searchFilters);
      setDataObj({
        candidates: candidatesFromAPI || [],
        loading: false,
      })
    }
  }, [dataObj.loading]);

  function handleSearchChange(searchTerm) {
    setFilterObject({
      ...filterObject,
      'firstname': searchTerm
    });
  }

  function handleSearchClick() {
    setDataObj({ ...dataObj, loading: true });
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
      <div className='flex justify-between items-center my-16'>
        <DashboardHeader headerText='Candidates' />
        <AddEntityButton 
          entity={ ENTITY }
          route={ROUTES.addUser}
        />
      </div>
      <Filters 
        handleFilterChange={handleFilterChange}
        defaultFilterObject={candidateFilterObject}
        filterObject={filterObject}
        searchTerm={filterObject.firstname}
        setSearchTerm={handleSearchChange}
        handleSearchClick={handleSearchClick}
        marginBottom='10'
      />
      <ResultContainer
        results={dataObj.candidates}
        loading={dataObj.loading}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}