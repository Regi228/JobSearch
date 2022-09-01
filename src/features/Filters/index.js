import PropTypes from 'prop-types';
import Filter from './Filter';
import FilterSearch from '../../components/FilterSearch';

export default function Filters({ handleFilterChange, defaultFilterObject, filterObject, searchTerm, setSearchTerm, handleSearchClick, marginBottom }) {
  
  let filterContainerStyles = 'pt-10 vw-768:px-14 ';
  if ( marginBottom ) {
    filterContainerStyles += `mb-${marginBottom} `;
  }
  if ( filterObject && Object.keys(filterObject).length > 0 ) {
    filterContainerStyles += 'pb-6 ';
  }
  return (
    <div className={ filterContainerStyles }>
      { renderSearchBar(searchTerm, setSearchTerm, handleSearchClick) }
      <div className='flex flex-wrap'>
        { renderFilters(defaultFilterObject, filterObject, handleFilterChange) }
      </div>
    </div>
  )
}

Filters.propTypes = {
  handleFilterChange: PropTypes.func,
  marginBottom: PropTypes.string,
  defaultFilterObject: PropTypes.object, // Shape changes significantly
  filterObject: PropTypes.object, // Shape changes significantly
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func,
  handleSearchClick: PropTypes.func,
}

function renderSearchBar(searchTerm, setSearchTerm, handleSearchClick) {
  if ( setSearchTerm ) { // if provided a function, render search bar
    return (
      <FilterSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearchClick={handleSearchClick}
      />
    )
  }
}

function renderFilters(defaultFilterObject, filterObject, handleFilterChange) {
  if ( !filterObject && !defaultFilterObject ) {
    return null;
  }
  
  return Object.entries(defaultFilterObject).map(([key, value]) => {
    const filterType = key;
    const choices = value;
    const chosen = filterObject ? filterObject[filterType] : null;
    return (
      <Filter
        key={filterType}
        filterType={filterType}
        choices={choices}
        chosen={chosen}
        handleFilterChange={handleFilterChange}
      />
    )
  })
}