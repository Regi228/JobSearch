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
    containerStyles: 'h-24 hidden md:flex flex-row-reverse items-center w-120 ml:w-160 lg:w-200 xl:w-240 border-lightGray border-solid border-2 rounded-2xl pl-8 ml:pl-16 pr-4',
    searchIconStyles: 'h-16 w-16 mr-10 bg-blue rounded-full flex justify-center items-center',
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