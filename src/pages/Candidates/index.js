import { useState, useEffect, useContext } from 'react';
import {  Navigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddEntityButton from '../../components/AddEntityButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CandidateContext } from '../../services/CandidateContext';
import { candidateFilterObject } from '../../utils/filterObjects';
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

  const [filteredCandidates, setfilteredCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const { candidates } = useContext(CandidateContext);

  useEffect(() => {
    console.log('API call to get  candidates'); // TODO: API: get candidates
    setfilteredCandidates(candidates);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    console.log(searchTerm)
  }

  function handleFilterChange() {
    console.log('BARK'); // TODO: API: filter by correct properties
  }

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <section className='mr-20'>
      <DashboardHeader headerText='Candidates' />
      <div className='flex justify-between items-center mt-16 mb-30'>
        <SearchBar 
          handleSearchChange={handleSearchChange}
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
        results={filteredCandidates}
        type={ RESULT_CONTAINER_TYPE }
      />
    </section>
  )
}