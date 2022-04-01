import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader';
import SearchBar from '../../components/SearchBar';
import AddButton from '../../components/AddButton';
import Filters from '../../components/Filters';
import ResultContainer from '../../components/ResultContainer';
import { CandidateContext } from '../../services/CandidateContext';

const filterObject = {
  'Location': [
    'Any',
    'Open',
    'Closed'
  ],
  'Filter 1': [
    'Any',
    'Option 1',
    'Option 2'
  ],
  'Filter 2': [
    'Any',
    'Option 1',
    'Option 2'
  ],
  'Filter 3': [
    'Any',
    'Option 1',
    'Option 2'
  ],
}

export default function Candidates() {
  const [filteredCandidates, setfilteredCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const { candidates } = useContext(CandidateContext);
  const navigate = useNavigate();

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

  function handleAddClick() {
    navigate('/candidates/new');
  }

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <section>
      <DashboardHeader headerText='Candidates' />
      <div className='flex mt-16'>
        <SearchBar 
          handleSearchChange={handleSearchChange}
          placeholder='Search Candidates...'
          additionalStyles='mr-14 mt-2' />
        <AddButton 
          entity='Candidate'
          handleClick={handleAddClick} />
      </div>
      <Filters
        handleFilterChange={handleFilterChange}
        filterObject={filterObject} />
      <ResultContainer
        results={filteredCandidates}
        type='candidate' />
    </section>
  )
}