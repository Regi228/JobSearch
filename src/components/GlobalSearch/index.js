import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import SearchBar from '../SearchBar';

export default function GlobalSearch({ placeholder, handleNewResults }) {

  const [ searchTerm, setSearchTerm ] = useState(false)

  useEffect( () => {
    // TODO: API: send searchTerm to backend
    searchTerm; // Filter by search term
    const results = [];
    handleNewResults(results);
  }, [])

  function handleSearchChange(searchTerm) {
    setSearchTerm(searchTerm)
  }

  return (
    <>
      <SearchBar
        placeholder={placeholder} 
        handleSearchChange={handleSearchChange} />
    </>
  )
}

GlobalSearch.propTypes = {
  placeholder: PropTypes.string.isRequired,
  handleNewResults: PropTypes.func.isRequired
}