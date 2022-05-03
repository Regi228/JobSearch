import PropTypes from 'prop-types';

export default function FilterSearch({ searchTerm, setSearchTerm }) {
  return (
    <div className='rounded-2xl h-26 mb-12 '>
      <input
        type='text'
        className='h-full border-gray border-solid border-y-2 border-l-2 rounded-l-2xl pl-10 text-gray text-md '
        placeholder='Keywords'
        value={ searchTerm }
        onChange={ setSearchTerm }
      />
      <button 
        className=''
      >
        Search
      </button>
    </div>
  )
}

FilterSearch.propTypes = {
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
}