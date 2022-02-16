import { useState } from 'react';
import locationIcon from '../../assets/images/location-icon.png';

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
    <div className='relative ml-10'>
      <div id='title-wrapper' onClick={toggleDropdown} className={'border-gray border-2 rounded-2xl flex items-center pl-4 h-20' + (filterType === 'Location' ? ' w-72' : ' w-56')}>
        {filterType === 'Location' && <img src={locationIcon} alt='Location' className='max-w-10 max-h-10 mr-1' />}
        <p id='title' className='font-spaceGrotesk font-bold text-md text-medGray'>{ selected }</p>
      </div>
      {showDropdown && (
        <div id='dropdown-wrapper' className='absolute top-20'>
          {choices.map(choice => {
            return (
              <div className='bg-white' onClick={() => handleChoiceClick(choice)}>
                {choice}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function Filters() {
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
    <div className='flex'>
      <Filter filterType='Location' choices={locationChoices} />
      <Filter filterType='Specialty' choices={specialtyChoices} />
      <Filter filterType='Listing Age' choices={listingAgeChoices} />
    </div>
  )
}
