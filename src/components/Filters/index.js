import { useState } from 'react';
import locationIcon from '../../assets/images/location-icon.png';

function Filter({ filterType }) {
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <div>
      <div id='title-wrapper' onClick={toggleDropdown} className={'border-gray border-2 rounded-2xl flex items-center pl-12 h-20' + (filterType === 'location' ? ' w-80' : ' w-56')}>
        {filterType === 'location' && <img src={locationIcon} alt='location' className='max-w-10 max-h-10 mr-0.5' />}
        <p id='title' className='font-spaceGrotesk font-bold text-md text-medGray'>Filter</p>
      </div>
      {showDropdown && (
        <div id='dropdown-wrapper'>
          <div>
            Option 1
          </div>
          <div>
            Option 2
          </div>
          <div>
            Option 3
          </div>
        </div>
      )}
    </div>
  )
}

export default function Filters() {
  return (
    <div className='flex'>
      <Filter filterType='location' />
      <Filter filterType='role' />
      <Filter filterType='listingAge' />
    </div>
  )
}
