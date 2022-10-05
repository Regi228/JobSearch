import PropTypes from 'prop-types';
import { renderDropdownFilters } from '../Filters';
import FilterSearch from '../../components/FilterSearch';

const dropdownFilters = [
  'Expertise',
  'On-Site/Remote',
  'Years Experience',
  'Status',
];

export default function CareerFilterLayout(props) {
  const {
    defaultFilterObject,
    filterObject,
    handleFilterChange,
    searchTerm,
    setSearchTerm,
    handleSearchClick,
    clearFilters,
  } = props;
  
  const dropdownFilterObject = {};
  dropdownFilters.forEach(filter => {
    dropdownFilterObject[filter] = filterObject[filter];
  });

  return (
    <div className='flex flex-col gap-xxl-4'>
      <div className='flex flex-wrap gap-xxl-4'>
        { renderDropdownFilters(defaultFilterObject, dropdownFilterObject, handleFilterChange) }
      </div>
      <div className='flex items-center gap-[65px]'>
        <FilterSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          handleSearchClick={handleSearchClick}
          placeholder='Search Careers'
          width='w-1/2'
        />
        <button
          className='text-royalBlue text-sm whitespace-nowrap'
          onClick={clearFilters}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}

CareerFilterLayout.propTypes = {
  defaultFilterObject: PropTypes.object,
  filterObject: PropTypes.object,
  handleFilterChange: PropTypes.func,
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func,
  handleSearchClick: PropTypes.func,
  clearFilters: PropTypes.func,
};