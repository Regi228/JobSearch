import PropTypes from 'prop-types';
import Filter from './Filter';
import FilterSearch from '../FilterSearch';

export default function Filters({ handleFilterChange, defaultFilterObject, filterObject, searchTerm, setSearchTerm, handleSearchClick, marginBottom }) {
  let containerStyles = 'w-full max-w-400 ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  let filterContainerStyles = 'bg-smokeGray pt-10 px-14 ';
  if ( filterObject && Object.keys(filterObject).length > 0 ) {
    filterContainerStyles += 'pb-6 ';
  }
  return (
    <div className={ containerStyles }>
      <h4 className='font-bold text-slateGray text-h4 mb-8 mt-2'>Filter</h4>
      <div className={ filterContainerStyles }>
        { renderSearchBar(searchTerm, setSearchTerm, handleSearchClick) }
        <div className='flex flex-wrap'>
          { renderFilters(defaultFilterObject, filterObject, handleFilterChange) }
        </div>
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