import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import HideButton from '../HideButton';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdOutlineLaptopMac as LaptopIcon } from 'react-icons/md';
import locationIcon from '../../../assets/icons/placepin.svg';
import clockIcon from '../../../assets/icons/clock.svg';
import { stateCodeMap } from '../../../utils/constants';

export default function CareerCard({ data }) {
  const hidden = data.hidden ? data.hidden : false;
  const [ isHidden, setIsHidden ] = useState(hidden);
  if ( isHidden ) {
    return null;
  }

  // Format state if not state code. 'Oklahoma' -> 'OK'
  if ( data.address_state.length > 2 ) {
    data.address_state = stateCodeMap[data.address_state];
  }
  const addressString = `${data.address_city}, ${data.address_state}`;

  return (
    <div className='relative w-full'>
      <Link 
        to={`${ROUTES.careers}/${data.id}`}
        className='h-96 w-full flex mb-10 px-16 pt-16 cursor-pointer bg-white border border-gray border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
        tabIndex='0'
      >
        {/* Card Image */}
        <div className='h-48 w-48 p-4 mr-10 flex justify-center items-center border border-solid border-smokeGray'>
          { renderCardImage(data) }
        </div>
        <div className='grow'>
          {/* Title */}
          <h6 className='text-h6 font-spaceGrotesk font-semibold text-textBlack leading-none'>{data.title}</h6>
          {/* Expertise */}
          <p className='text-royalBlue font-spaceGrotesk font-semibold mt-4'>{'EXPERTISE HERE'}</p>
          {/* First row icons */}
          <div className='w-full flex items-center mt-4'>
            {/* Location */}
            <div className='w-1/3 flex items-center'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Employement Type */}
            <div className='w-1/3 flex items-center'>
              <img 
                src={clockIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{data.employmentType}</p>
            </div>
            {/* Remote/Onsite/Hybrid */}
            <div className='w-1/3 flex items-center'>
              <LaptopIcon
                className='fill-gray h-8 w-8 mr-5' />
              <p className='text-textBlack'>{data.onSite}</p>
            </div>
          </div>
          {/* Second row icons */}
          <div className='w-full flex items-center mt-8'>
            {/* Location */}
            <div className='w-1/3 flex'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Location */}
            <div className='w-1/3 flex'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Location */}
            <div className='w-1/3 flex'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
          </div>
        </div>
      </Link>
      <FavoriteButton
        type={'job'}
        data={data} />
      <HideButton
        type={'job'}
        data={data}
        setIsHidden={setIsHidden} />
    </div>
  )
}

CareerCard.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.string.isRequired,
    hidden: PropTypes.bool,
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    company_logo: PropTypes.string,
    title: PropTypes.string,
    employmentType: PropTypes.string,
    onSite: PropTypes.string,
  }).isRequired,
  index: PropTypes.number,
}

function renderCardImage(data) {
  if ( !data.company_logo ) {
    return <CareerIcon className='h-28 w-32 fill-royalBlue' />
  } else {
    return <img
      className=''
      src={data.company_logo}
    />
  }
}