import { useState } from 'react';
import FilterSearch from '../FilterSearch';
import AccessibleDropdown from '../AccessibleDropdown';
import { jobFilterObject } from '../../utils/filterObjects';

function adjustJobFilterObject() {
  const adjustedJobFilterObject = {
    onSite: jobFilterObject.Remote,
    expertise: jobFilterObject.Expertise,
  }

  adjustedJobFilterObject.onSite[0] = 'Any Work Setting';
  adjustedJobFilterObject.expertise[0] = 'Any Expertise';
  
  return adjustedJobFilterObject;
}

export default function ExploreSearch() {
  const filterObject = adjustJobFilterObject();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState({
    title: '',
    onSite: 'Any Work Setting',
    expertise: 'Any Expertise',
  });

  function handleSearchClick() {
    console.log('searchTerm', searchTerm);
  }

  function handleFilterChange(name, value) {
    setFilterState({
      ...filterState,
      [name]: value,
    });
  }

  return (
    <div className=' absolute -bottom-76 h-144 flex flex-col items-center w-380 bg-gradient-to-b from-blue to-lightBlue rounded-2xl'>
      <h5 className='text-[3rem] text-white font-spaceGrotesk font-semibold text-center mt-18 mb-16'>
        {'Search from {2500} Opportunities from {350} Companies'}
      </h5>
      <FilterSearch
        searchTerm={ searchTerm }
        setSearchTerm={ setSearchTerm }
        handleSearchClick={ handleSearchClick }
        placeholder='Job title or keywords'
        width='w-140'
      />
      <div className='flex items-center mt-10'>
        <AccessibleDropdown
          type='single-select'
          name='onSite'
          choices={filterObject.onSite}
          currentChosen={filterState.onSite}
          onChange={handleFilterChange}
          stylesObject={{
            baseStyles: 'bg-white text-gray tracking-wide border-gray border-2 border-solid rounded-l-2xl pl-10 pr-6 ',
            inputHeight: 'h-18 ',
            inputWidth: 'w-80 ',
            marginBottom: 'mb-0 ',
          }}
          dropdownArrow={true}
        />
        <AccessibleDropdown
          type='single-select'
          name='onSite'
          choices={filterObject.onSite}
          currentChosen={filterState.onSite}
          onChange={handleFilterChange}
          stylesObject={{
            baseStyles: 'bg-white text-gray tracking-wide border-gray border-y-2 border-solid pl-10 pr-6 ',
            inputHeight: 'h-18 ',
            inputWidth: 'w-92 ',
            marginBottom: 'mb-0 ',
          }}
          dropdownArrow={true}
        />
        <button 
          className='h-17 bg-buttonGreen text-white text-md px-7 rounded-r-xl'
          onClick={handleSearchClick}
        >
          Show me
        </button>
      </div>
    </div>
  )
}