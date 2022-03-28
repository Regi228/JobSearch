import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import searchWhite from './assets/search-white.webp';

function renderSearchIcon(type) {
  if (type === 'small') {
    return null;
  }

  return (
    <div className="h-16 w-16 lg:h-24 lg:w-24 xs:ml-6 mr-10 bg-blue rounded-full flex justify-center items-center">
      <img
        src={searchWhite}
        alt="search icon"
        className='h-5/6'/>
    </div>
  )
}

function buildStyles(type, marginBottom) {
  let inputStyles = 'flex-1 h-5/6 xs:placeholder:text-md lg:placeholder:text-xl ';
  let searchContainerStyles = 'bg-white border-solid border-2 border-lightGray rounded-2xl flex items-center ';
  
  if ( marginBottom ) {
    searchContainerStyles += `mb-${marginBottom} `;
  }

  if ( type === 'small' ) {
    searchContainerStyles += 'p-4 h-24 w-135 xs:w-160 lg:h-28 lg:w-160 ';
  } else {
    searchContainerStyles += 'justify-evenly p-4 h-24 w-135 xs:w-160 lg:h-36 lg:w-210 ';
  }


  return { searchContainerStyles, inputStyles }
}

export default function SearchBar({ handleSearchChange, type, marginBottom }) {
  // TODO: implement useState to hide search icon on focus
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Send Axios request here
      handleSearchChange(searchTerm);
    }, 300)

    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])
  
  const { searchContainerStyles, inputStyles } = buildStyles(type, marginBottom);

  return (
    <div className={ searchContainerStyles }>
      { renderSearchIcon(type) }
      <input
        type='text'
        placeholder='Search for companies or jobs...'
        onChange={(e) => setSearchTerm(e.target.value)}
        className={ inputStyles } />
    </div>
  )
}

SearchBar.propTypes = {
  handleSearchChange: PropTypes.func.isRequired,
  type: PropTypes.string,
  marginBottom: PropTypes.string
}