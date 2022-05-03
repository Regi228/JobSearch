import PropTypes from 'prop-types';

export default function FilterSearch({ searchTerm, setSearchTerm }) {
  return (
    <div>
      <label>?</label>
      <input
        type='text'
        placeholder='Keywords'
        value={ searchTerm }
        onChange={ setSearchTerm }
      />
    </div>
  )
}

FilterSearch.propTypes = {
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
}