import { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import debounce from 'lodash/debounce';
import SearchBar from '../SearchBar';
import { getCompanies, getJobs } from '../../services/API';

export default function GlobalSearch({ placeholder }) {
  const [ searchTerm, setSearchTerm ] = useState('');
  const [ results, setResults ] = useState({
    jobs: [],
    companies: [],
    candidates: []
  });

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setSearchTerm( searchTerm );
    debounceSearchTermFunction( searchTerm );
  }

  const debounceSearchTermFunction = useCallback(
    debounce( handleDebounce, 300 ),
    []
  );

  async function handleDebounce( searchTerm ) {
    if ( searchTerm === '' ) {
      return setResults({
        jobs: [],
        companies: [],
        candidates: []
      });
    }

    // TODO: API: Candidates
    const [jobResults, companyResults] = await Promise.all([
      getJobs( searchTerm ),
      getCompanies( searchTerm ),
    ]);

    const resultsObject = {
      jobs: jobResults.length ? jobResults : [],
      companies: companyResults.length ? companyResults : [],
      candidates: []
    };

    setResults( resultsObject );
  }
  
  /* STYLES & RENDER */
  const stylesObject = {
    containerStyles: 'flex flex-row-reverse items-center justify-evenly p-3 pl-6 h-18 w-135 xs:w-160 bg-white border-solid border-2 border-lightGray rounded-2xl ',
    searchIconStyles: 'h-12 w-12 ml-6 bg-blue rounded-full flex justify-center items-center',
    inputStyles: 'flex-1 h-5/6 xs:placeholder:text-md lg:placeholder:text-xl'
  }

  return (
    <div className='relative'>
      <SearchBar
        searchTerm={ searchTerm }
        setSearchTerm={ handleSearchChange }
        placeholder={ placeholder } 
        alternateStylesObject={ stylesObject } />
      { renderResults( results ) }
    </div>
  )
}

GlobalSearch.propTypes = {
  placeholder: PropTypes.string
}

function renderResults( results ) {
  const { jobs, companies, candidates } = results;
  if ( !jobs.length && !companies.length && !candidates.length ) {
    return null;
  }
}