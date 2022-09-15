import PropTypes from 'prop-types';
import { renderDropdownFilters, renderCheckboxFilters, renderSearchBarRow } from '../Filters';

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
        { renderCheckboxFilters(defaultFilterObject, dropdownFilterObject, handleFilterChange) }
      </div>
      { renderSearchBarRow('Search Candidates', searchTerm, setSearchTerm, handleSearchClick, clearFilters) }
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