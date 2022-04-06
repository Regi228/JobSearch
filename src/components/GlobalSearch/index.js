import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import SearchBar from '../SearchBar';

export default function GlobalSearch({ placeholder }) {
  const [ searchTerm, setSearchTerm ] = useState('');
  const [ results, setResults ] = useState({
    jobs: [],
    companies: [],
    candidates: []
  });

  useEffect( () => {
    // TODO: API: send searchTerm to backend
    if ( searchTerm === '' ) {
      return setResults({
        jobs: [],
        companies: [],
        candidates: []
      });
    }
    console.log('results');
  }, [searchTerm])

  function handleSearchChange( searchTerm ) {
    setSearchTerm( searchTerm );
  }
  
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