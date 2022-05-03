import PropTypes from 'prop-types';
import searchIcon from '../../assets/images/search-icon.svg';

export default function FilterSearch({ searchTerm, setSearchTerm, handleSearchClick }) {
  function handleChange(e) {
    setSearchTerm(e.target.value);
  }

  function handleKeydown(e) {
    if (e.keyCode === 13) {
      handleSearchClick();
    }
  }
  
  return (
    <div 
      className='flex items-center rounded-2xl h-26 mb-12 '
      onKeyDown={handleKeydown}
    >
      <input
        type='text'
        className='h-full border-gray border-solid border-y-2 border-l-2 rounded-l-2xl pl-10 text-gray text-md '
        placeholder='Keywords'
        value={ searchTerm }
        onChange={ handleChange }
      />
      <button 
        className='h-full bg-buttonGreen flex items-center text-white text-ml rounded-r-2xl pl-8 pr-14 tracking-wide'
        onClick={ handleSearchClick }
      >
        <img
          src={ searchIcon }
          alt='search'
          className='w-10 h-10 mr-5'
        />
        <span>Search</span>
      </button>
    </div>
  )
}

FilterSearch.propTypes = {
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  handleSearchClick: PropTypes.func,
}