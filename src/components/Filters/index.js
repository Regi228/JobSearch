import PropTypes from 'prop-types';
import Filter from './Filter';
import FilterSearch from '../FilterSearch';

export default function Filters({ handleFilterChange, filterObject, searchTerm, setSearchTerm, handleSearchClick, marginBottom }) {
  let containerStyles = 'w-full max-w-400 ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  return (
    <div className={ containerStyles }>
      <h4 className='font-bold text-slateGray text-h4 mb-8 mt-2'>Filter</h4>
      <div className='bg-smokeGray pt-10 pb-6 px-14'>
        { renderSearchBar(searchTerm, setSearchTerm, handleSearchClick) }
        <div className='flex flex-wrap'>
          { renderFilters(filterObject, handleFilterChange) }
        </div>
      </div>
    </div>
  )
}

Filters.propTypes = {
  handleFilterChange: PropTypes.func.isRequired,
  marginBottom: PropTypes.string,
  filterObject: PropTypes.object.isRequired, // Shape changes significantly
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

function renderFilters(filterObject, handleFilterChange) {
  return Object.entries(filterObject).map(([key, value]) => {
    const filterType = key;
    const choices = value;
    return (
      <Filter
        key={filterType}
        filterType={filterType}
        choices={choices}
        handleFilterChange={handleFilterChange}
      />
    )
  })
}