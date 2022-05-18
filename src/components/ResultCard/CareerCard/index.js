import { Link } from 'react-router-dom';
import * as ROUTES from '../../../routes';
import PropTypes from 'prop-types';
import FavoriteButton from '../FavoriteButton';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdGroups as EmployeesIcon } from 'react-icons/md';
import locationIcon from '../../../assets/icons/placepin.svg';
import { buildCompanyAddress } from '../../../utils/formatFunctions';

export default function CompanyCard({ data }) {
  console.log(data);
  // Format state if not state code. 'Oklahoma' -> 'OK'
  const addressString = buildCompanyAddress(data);
  const employeeString = data.numEmployees ? `${data.numEmployees} Employees` : 'N/A';
  let description = '';
  if ( data.getro_description ) {
    description = data.getro_description;
  } else if ( data.bh_description ) {
    description = data.bh_description;
  } else {
    description = 'No description available';
  }

  return (
    <div 
      className='relative w-full'
      key={data.bh_id}
    >
      <Link 
        to={`${ROUTES.companies}/${data.bh_id}`}
        className='h-92 w-full flex mb-10 px-16 pt-16 cursor-pointer border border-gray border-solid rounded-3xl remove-outline hover:border-royalBlue focus:border-cyan active:border-cyan hover:border-3 focus:border-3 active:border-3'
        tabIndex='0'
      >
        {/* Card Image */}
        <div className='h-48 w-48 p-4 mr-10 flex justify-center items-center border border-solid border-smokeGray'>
          { renderCardImage(data) }
        </div>
        <div className='w-80%'>
          {/* Title */}
          <h6 className='text-h6 font-spaceGrotesk font-semibold text-textBlack leading-none'>{data.name}</h6>
          {/* First row icons */}
          <div className='w-full flex items-center mt-5'>
            {/* Location */}
            <div className='w-1/2 flex items-center'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Number of Employees */}
            <div className='w-1/2 flex items-center'>
              <EmployeesIcon className='fill-gray h-11 w-12 mr-6' />
              <p className='text-textBlack'>{employeeString}</p>
            </div>
          </div>
          {/* Second row */}
          <div className='flex items-center mt-5'>
            {/* Description */}
            <p className='text-textBlack h-28 line-clamp-3'>{description}</p>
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
    bh_city: PropTypes.string,
    bh_state: PropTypes.string,
    logo: PropTypes.string,
    name: PropTypes.string,
    numEmployees: PropTypes.string,
    bh_description: PropTypes.string,
    getro_description: PropTypes.string,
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