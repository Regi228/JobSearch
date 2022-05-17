import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import locationIcon from '../../../assets/icons/placepin.svg';
import clockIcon from '../../../assets/icons/clock.svg';
import { buildCompanyAddress } from '../../../utils/formatFunctions';

export default function CompanyCard({ data }) {
  console.log(data);
  // Format state if not state code. 'Oklahoma' -> 'OK'
  let addressString = buildCompanyAddress(data);

  return (
    <div 
      className='relative w-full'
      key={data.bh_id}
    >
      <Link 
        to={`${ROUTES.companies}/${data.bh_id}`}
        className='h-96 w-full flex mb-10 px-16 pt-16 cursor-pointer border border-gray border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
        tabIndex='0'
      >
        {/* Card Image */}
        <div className='h-48 w-48 p-4 mr-10 flex justify-center items-center border border-solid border-smokeGray'>
          { renderCardImage(data) }
        </div>
        <div className='grow'>
          {/* Title */}
          <h6 className='text-h6 font-spaceGrotesk font-semibold text-textBlack leading-none'>{data.name}</h6>
          {/* Expertise */}
          <p className='text-royalBlue font-spaceGrotesk font-semibold mt-4'>{'EXPERTISE HERE'}</p>
          {/* First row icons */}
          <div className='w-full flex items-center mt-4'>
            {/* Location */}
            <div className='w-1/2 flex items-center'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Employement Type */}
            <div className='w-1/2 flex items-center'>
              <img 
                src={clockIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{data.employmentType}</p>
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
        type={'company'}
        data={data} />
    </div>
  )
}

CompanyCard.propTypes = {
  data: PropTypes.shape({
    bh_id: PropTypes.string,
    hidden: PropTypes.bool,
    bh_city: PropTypes.string,
    bh_state: PropTypes.string,
    logo: PropTypes.string,
    name: PropTypes.string,
    employmentType: PropTypes.string,
    onSite: PropTypes.string,
  }).isRequired,
  index: PropTypes.number,
}

function renderCardImage(data) {
  if ( !data.logo ) {
    return <CareerIcon className='h-28 w-32 fill-royalBlue' />
  } else {
    return <img
      className=''
      src={data.logo}
    />
  }
}