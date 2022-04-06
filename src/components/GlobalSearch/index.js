import { useState, useCallback, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import debounce from 'lodash/debounce';
import SearchBar from '../SearchBar';
import LoadingSpinner from '../LoadingSpinner';
import { getCompanies, getJobs } from '../../services/API';
import listenForOutsideClicks from '../../hooks/outsideClickWrapper';

export default function GlobalSearch({ placeholder }) {
  const [ searchTerm, setSearchTerm ] = useState('');
  const [ results, setResults ] = useState({
    jobs: [],
    companies: [],
    candidates: [],
    loading: false,
    forceHidden: true
  });
  // State and ref to listen for outside clicks
  const [listening, setListening] = useState(false);
  const menuRef = useRef(null);

  /* EVENT HANDLERS */
  function handleSearchChange( searchTerm ) {
    setSearchTerm( searchTerm );
    setResults({ ...results, loading: true, forceHidden: false });
    debounceSearchTermFunction( searchTerm );
  }

  /* Debounce functions will wait until user stops typing to send API call */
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

    // TODO: API: Candidates if role === 'company' || 'coordinator'
    const [jobResults, companyResults] = await Promise.all([
      getJobs( searchTerm ),
      getCompanies( searchTerm ),
    ]);

    const resultsObject = {
      jobs: jobResults.length ? jobResults : [],
      companies: companyResults.length ? companyResults : [],
      candidates: [], // TODO: ^^
      loading: false,
    };

    setResults( resultsObject );
  }

  /* Close dropdown on any outside clicks */
  const closeDropdown = () => {
    setResults({ ...results, forceHidden: true });
  };

  useEffect(() => {
    listenForOutsideClicks(listening, setListening, menuRef, closeDropdown);
  }, [closeDropdown]);
  
  /* STYLES & RENDER */
  const stylesObject = {
    containerStyles: 'flex flex-row-reverse items-center justify-evenly p-3 pl-6 h-18 w-135 xs:w-160 bg-white border-solid border-2 border-lightGray rounded-2xl ',
    searchIconStyles: 'h-12 w-12 ml-6 bg-blue rounded-full flex justify-center items-center',
    inputStyles: 'flex-1 h-5/6 xs:placeholder:text-md lg:placeholder:text-xl'
  }

  return (
    <div className='relative'>
      <div ref={menuRef} >
        <SearchBar
          searchTerm={ searchTerm }
          setSearchTerm={ handleSearchChange }
          placeholder={ placeholder } 
          alternateStylesObject={ stylesObject } />
      </div>
      { renderResultsContainer( results, searchTerm ) }
    </div>
  )
}

GlobalSearch.propTypes = {
  placeholder: PropTypes.string
}

function renderResultsContainer( results, searchTerm ) {
  if ( !searchTerm || results.forceHidden ) { // if no searchTerm, no results to display
    return null;
  }
  // const { jobs, companies, candidates } = results;
  return (
    <div className='absolute z-20 top-full w-full flex justify-center items-center min-h-50 rounded-2xl shadow-resultCardShadow bg-white '>
      { renderResults( results ) }
    </div>
  )
}

function renderResults( results ) {
  if ( results.loading ) {
    return <LoadingSpinner
      height='75'
      width='75' 
    />;
  }
  // const { jobs, companies, candidates } = results;
  console.log(results);
  return (
    <div className=''>
      Some of dem results, homie
    </div>
  )
}