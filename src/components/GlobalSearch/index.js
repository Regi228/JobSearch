import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import SearchBar from '../SearchBar';
export default function GlobalSearch({ placeholder, handleNewResults }) {
  const [ searchTerm, setSearchTerm ] = useState('')

  useEffect( () => {
    // TODO: API: send searchTerm to backend
    searchTerm; // Filter by search term
    const results = [];
    handleNewResults(results);
  }, [])

  function handleSearchChange(searchTerm) {
    // Filter?
    setSearchTerm(searchTerm)
  }
  
  const stylesObject = {
    containerStyles: 'flex flex-row-reverse items-center justify-evenly p-3 pl-6 h-18 w-135 xs:w-160 lg:h-36 lg:w-210 bg-white border-solid border-2 border-lightGray rounded-2xl ',
    searchIconStyles: 'h-12 w-12 lg:h-24 ml-6 bg-blue rounded-full flex justify-center items-center',
    inputStyles: 'flex-1 h-5/6 xs:placeholder:text-md lg:placeholder:text-xl'
  }

  return (
    <>
      <SearchBar
        searchTerm={ searchTerm }
        setSearchTerm={ handleSearchChange }
        placeholder={ placeholder } 
        alternateStylesObject={ stylesObject } />
    </>
  )
}

GlobalSearch.propTypes = {
  placeholder: PropTypes.string,
  handleNewResults: PropTypes.func.isRequired
}