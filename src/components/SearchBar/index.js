import PropTypes from 'prop-types';
import searchWhite from '../../assets/images/search-white.webp';

export default function SearchBar({ searchTerm, setSearchTerm, placeholder, marginBottom }) {
  let containerStyles = 'flex items-center justify-evenly p-4 h-24 w-135 xs:w-160 lg:h-36 lg:w-210 bg-white border-solid border-2 border-lightGray rounded-2xl ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  function handleChange(e) {
    setSearchTerm(e.target.value);
  }

  const placeholderText = placeholder || 'Search for companies or jobs...';
  return (
    <label 
      className={ containerStyles }
      htmlFor={ placeholder }
    >
      <div className='h-16 w-16 lg:h-24 lg:w-24 xs:ml-6 mr-10 bg-blue rounded-full flex justify-center items-center'>
        <img
          src={ searchWhite }
          alt='search icon'
          className='h-5/6'/>
      </div>
      <input
        type='text'
        id={ placeholder }
        placeholder={ placeholderText }
        value={ searchTerm }
        onChange={ handleChange }
        className='flex-1 h-5/6 xs:placeholder:text-md lg:placeholder:text-xl' />
    </label>
  )
}

SearchBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  setSearchTerm: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  marginBottom: PropTypes.string
}