import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FilterSearch from '../FilterSearch';
import AccessibleDropdown from '../AccessibleDropdown';
import { jobFilterObject } from '../../utils/filterObjects';
import * as ROUTES from '../../routes';

function adjustJobFilterObject() {
  const adjustedJobFilterObject = { ...jobFilterObject }

  adjustedJobFilterObject.Remote[0] = 'Any Work Setting';
  adjustedJobFilterObject.Expertise[0] = 'Any Expertise';
  
  return adjustedJobFilterObject;
}

export default function ExploreSearch() {
  const navigate = useNavigate();
  const filterObject = adjustJobFilterObject();
  const [filterState, setFilterState] = useState({
    title: '',
    Remote: 'Any Work Setting',
    Expertise: 'Any Expertise',
  });

  function handleSearchClick() {
    const params = {};
    if (filterState.title) {
      params.title = filterState.title;
    }
    if (filterState.Remote !== 'Any Work Setting') {
      params.Remote = filterState.Remote;
    }
    if (filterState.Expertise !== 'Any Expertise') {
      params.Expertise = filterState.Expertise;
    }
    navigate(ROUTES.careers, { state: { ...params } });
  }

  function handleFilterChange(name, value) {
    setFilterState({
      ...filterState,
      [name]: value,
    });
  }

  function handleSearchChange(searchTerm) {
    handleFilterChange('title', searchTerm);
  }

  return (
    <div className=' absolute -bottom-76 h-144 flex flex-col items-center w-380 bg-gradient-to-b from-royalBlue to-blue rounded-2xl'>
      <h5 className='text-[3rem] text-white font-spaceGrotesk font-semibold text-center mt-18 mb-16'>
        {'Search from {2500} Opportunities from {350} Companies'}
      </h5>
      <FilterSearch
        searchTerm={ filterState.title }
        setSearchTerm={ handleSearchChange }
        handleSearchClick={ handleSearchClick }
        placeholder='Job title or keywords'
        width='w-140'
      />
      <div className='flex items-center mt-10'>
        <AccessibleDropdown
          type='single-select'
          name='Remote'
          choices={filterObject.Remote}
          currentChosen={filterState.Remote}
          onChange={handleFilterChange}
          stylesObject={{
            baseStyles: 'bg-white text-gray tracking-wide border-gray border-2 border-solid rounded-l-2xl pl-10 pr-6 ',
            inputHeight: 'h-18 ',
            inputWidth: 'w-80 ',
            marginBottom: 'mb-0 ',
            listStyles: 'bg-white text-black70% border-gray border-2 border-solid ',
            listItemStyles: 'pl-6 pr-2 py-2 tracking-wide '
          }}
          showDropdownArrow={true}
        />
        <AccessibleDropdown
          type='single-select'
          name='Expertise'
          choices={filterObject.Expertise}
          currentChosen={filterState.Expertise}
          onChange={handleFilterChange}
          stylesObject={{
            baseStyles: 'bg-white text-gray tracking-wide border-gray border-y-2 border-solid pl-10 pr-6 ',
            inputHeight: 'h-18 ',
            inputWidth: 'w-92 ',
            marginBottom: 'mb-0 ',
            listStyles: 'bg-white text-black70% border-gray border-2 border-solid ',
            listItemStyles: 'pl-6 pr-2 py-2 tracking-wide '
          }}
          showDropdownArrow={true}
        />
        <button 
          className='h-17 bg-searchGreen text-white text-md px-7 rounded-r-xl'
          onClick={handleSearchClick}
        >
          Show me
        </button>
      </div>
    </div>
  )
}