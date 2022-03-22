import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import useWindowDimensions from '../../hooks/windowDimensions'; // Need because placeholder text in Tailwind isn't responsive for some reason?

export default function SearchBar({ handleSearchChange, placeholder }) {
  // TODO: implement useState to hide search icon on focus
  const [searchTerm, setSearchTerm] = useState('');
  const { width } = useWindowDimensions();

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Send Axios request here
      handleSearchChange(searchTerm);
    }, 300)

    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])
  
  return (
    <input
      type="text"
      placeholder={placeholder || 'Search...'}
      onChange={(e) => setSearchTerm(e.target.value)}
      className={'flex-1 h-5/6 placeholder-' + (width < 480 ? '16' : width < 1024 ? '18' : '24')} />
  )
}

SearchBar.propTypes = {
  handleSearchChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string
}