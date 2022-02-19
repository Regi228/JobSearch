import { useState } from 'react';
import locationIcon from '../../assets/images/location-icon.png';

// TODO: Functionality for filter choices

function Filter({ filterType, choices }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState(filterType);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleChoiceClick = (choice) => {
    setShowDropdown(false);
    setSelected(choice);
  };

  return (
    <div className='relative ml-10 mb-4'>
      <div id='title-wrapper' onClick={toggleDropdown} className={'flex items-center pl-4 h-20 border-lightGray' + (showDropdown ? ' border-t-2 border-x-2 rounded-t-2xl' : ' border-2 rounded-2xl') + (filterType === 'Location' ? ' w-72' : ' w-56')}>
        {filterType === 'Location' && <img src={locationIcon} alt='Location' className='max-w-10 max-h-10 mr-1' />}
        <p id='title' className='font-spaceGrotesk font-bold text-md text-medGray'>{ selected }</p>
      </div>
      {showDropdown && (
        <div id='dropdown-wrapper' className='absolute top-20 w-full border-solid border-2 border-lightGray rounded-b-2xl'>
          {choices.map((choice, idx) => {
            return (
              <div onClick={() => handleChoiceClick(choice)} className={'bg-white w-full px-1 py-1 text-medGray hover:bg-blue hover:text-white' + (idx === choices.length - 1 ? ' rounded-b-xl' : '') } key={choice}>
                {choice}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function Filters({ handleFilterChange }) {
  const locationChoices = [
    'Any',
    'Remote',
    'Tulsa, OK'
  ];
  const specialtyChoices = [
    'Any',
    'Technology',
    'Sales & Biz Dev'
  ];
  const listingAgeChoices = [
    'Any',
    'Last 7 days',
    'Last 14 days',
    'Last 30 days',
    'Last 90 days'
  ];

  return (
    <div className='flex flex-wrap md:flex-nowrap w-full'>
      <Filter filterType='Location' choices={locationChoices} />
      <Filter filterType='Specialty' choices={specialtyChoices} />
      <Filter filterType='Listing Age' choices={listingAgeChoices} />
    </div>
  )
}
