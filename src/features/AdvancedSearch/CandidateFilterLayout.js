import PropTypes from 'prop-types';
// import Filter from '../Filters/Filter';
// import FilterSearch from '../../components/FilterSearch';
import { renderDropdownFilters, renderCheckboxFilters } from '../Filters';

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
  console.log(props.defaultFilterObject);
  const {
    defaultFilterObject,
    filterObject,
    handleFilterChange,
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
    </div>
  );
}

CandidateFilterLayout.propTypes = {
  defaultFilterObject: PropTypes.object,
  filterObject: PropTypes.object,
  handleFilterChange: PropTypes.func,
};