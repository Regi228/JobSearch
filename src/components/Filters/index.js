import PropTypes from 'prop-types';
import Filter from './Filter';
import FilterSearch from '../FilterSearch';

export default function Filters({ handleFilterChange, filterObject, searchTerm, setSearchTerm, marginBottom }) {
  let containerStyles = 'w-full max-w-400 ';
  if ( marginBottom ) {
    containerStyles += `mb-${marginBottom} `;
  }

  return (
    <div className={ containerStyles }>
      <h4 className='font-bold text-slateGray text-h4 mb-8 mt-2'>Filter</h4>
      <div className='flex flex-wrap bg-smokeGray pt-10 pb-6 px-14'>
        { renderSearchBar(filterObject, handleFilterChange) }
        { renderFilters(filterObject, handleFilterChange) }
      </div>
    </div>
  )
}

Filters.propTypes = {
  handleFilterChange: PropTypes.func.isRequired,
  marginBottom: PropTypes.string,
  filterObject: PropTypes.object.isRequired // Shape changes significantly
}

function renderSearchBar(filterObject, handleFilterChange) {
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