import PropTypes from 'prop-types';
import { renderDropdownFilters, renderCheckboxFilters } from '../Filters';
import FilterSearch from '../../components/FilterSearch';

const dropdownFilters = [
  'Category',
  'Experience',
  'Remote Availability',
  'Employment Type',
];
const checkboxFilters = [
  'Willing to Relocate',
  'US Authorized',
];

export default function CandidateFilterLayout(props) {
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
  const checkboxFilterObject = {};
  dropdownFilters.forEach(filter => {
    dropdownFilterObject[filter] = filterObject[filter];
  });
  checkboxFilters.forEach(filter => {
    checkboxFilterObject[filter] = filterObject[filter];
  });

  return (
    <div className='flex flex-col gap-xxl-4'>
      <div className='flex flex-wrap gap-xxl-4'>
        { renderDropdownFilters(defaultFilterObject, dropdownFilterObject, handleFilterChange) }
      </div>
      <div className='flex flex-wrap gap-xxl-4'>
        { renderCheckboxFilters(defaultFilterObject, checkboxFilterObject, handleFilterChange) }
      </div>
      <div className='flex justify-between items-center gap-[65px]'>
        <FilterSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          handleSearchClick={handleSearchClick}
          placeholder='Search Candidates'
          width='w-1/2'
        />
        <button
          className='text-royalBlue text-sm whitespace-nowrap'
          onClick={clearFilters}
        >
          Clear All
        </button>
        {
          renderDropdownFilters(
            defaultFilterObject,
            { 'Status': filterObject['Status'] },
            handleFilterChange
          )
        }
      </div>
    </div>
  );
}

CandidateFilterLayout.propTypes = {
  defaultFilterObject: PropTypes.object,
  filterObject: PropTypes.object,
  handleFilterChange: PropTypes.func,
  searchTerm: PropTypes.string,
  setSearchTerm: PropTypes.func,
  handleSearchClick: PropTypes.func,
  clearFilters: PropTypes.func,
};