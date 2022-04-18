import PropTypes from 'prop-types';
import { MdLocationOn } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import Header from '../Header';
import urlDecode from '../../../utils/urlDecode';

export default function CompanyContent({ data, isMobile }) {
  let decodedName = urlDecode( data.name );
  if ( decodedName.includes('(mc)') ) { // Remove the ' (mc)' from the end of name if exists
    decodedName = decodedName.slice( 0, decodedName.length - 5 );
  }
  // if ( data.businessSectorList ) {
  //   data.businessSectorList = data.businessSectorList.replace(',', ', '); // Add space after commas
  // }
  data.name = decodedName;
  data.location = data.bh_location || data.getro_locations
  data.description = data.getro_description || data.bh_description;

  if ( isMobile ) {
    return <MobileContent data={ data } />
  } else {
    return <DesktopContent data={ data } />
  }
}

CompanyContent.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string,
    bh_location: PropTypes.string,
    getro_locations: PropTypes.string,
    location: PropTypes.string,
    bh_description: PropTypes.string,
    getro_description: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}

function MobileContent({ data }) {
  return (
    <>
      <Header 
        company={ data.name } 
        location={ data.location }
        isMobile={ true } />
      <p className='font-bold text-black70% truncate'>{ data.location }</p>
    </>
  )
}

MobileContent.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string,
    location: PropTypes.string,
  }).isRequired
}

function DesktopContent({ data }) {
  console.log(data);
  const employeeString = data.numEmployees ? `${data.numEmployees} Employees` : 'Employees N/A';

  return (
    <>
      <Header 
        title={ data.name } 
        isMobile={ false } />
      <div
        id='middle-row'
        className='flex justify-between'
      >
        <div className='flex w-1/2 items-center pr-1'>
          <MdLocationOn className='h-10 w-10 mr-2' />
          <p className='hidden sm:block text-md text-black70%  max-w-85% truncate'>{ data.location }</p>
        </div>
        <div className='flex w-1/2 items-center pr-1'>
          <FaUsers className='h-10 w-10 mr-2' />
          <p className='hidden sm:block text-md text-black70% truncate'>{ employeeString }</p>
        </div>
      </div>
      <p className=' font-spaceGrotesk italic text-black70% font-bold text-md line-clamp-2'>{ data.description }</p>
    </>
  )
}

DesktopContent.propTypes = {
  data: PropTypes.object.isRequired
}