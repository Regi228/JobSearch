import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import searchWhite from './assets/search-white.webp';
import useWindowDimensions from '../../hooks/windowDimensions'; // Need because placeholder text in Tailwind isn't responsive for some reason?

export default function SearchBar({ handleSearchChange, placeholder, additionalStyles }) {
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
  
  let containerStyles = 'flex items-center justify-evenly p-4 mb-30 h-24 w-135 xs:w-160 lg:h-36 lg:w-210 bg-white border-solid border-2 border-lightGray rounded-2xl ';
  if ( additionalStyles ) {
    containerStyles += additionalStyles;                    
  }
  return (
    <div className={containerStyles}>
      <div className="h-16 w-16 lg:h-24 lg:w-24 xs:ml-6 mr-10 bg-blue rounded-full flex justify-center items-center">
        <img
          src={searchWhite}
          alt="search icon"
          className='h-5/6'/>
      </div>
      <input
        type="text"
        placeholder={placeholder || 'Search for companies or jobs...'}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={'flex-1 h-5/6 placeholder-' + (width < 480 ? '16' : width < 1024 ? '18 text-md' : '24 text-xl')} />
    </div>
  )
}

SearchBar.propTypes = {
  handleSearchChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  additionalStyles: PropTypes.string,
}