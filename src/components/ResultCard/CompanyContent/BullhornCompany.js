import PropTypes from 'prop-types';
import { MdLocationOn } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import moneyIcon from '../assets/money-icon.webp';
import Header from '../Header';
import urlDecode from '../../../utils/urlDecode';

function MobileContent({ data }) {
  return (
    <>
      <Header 
        company={ data.name } 
        location={ data.address_address1 } 
        isMobile={ true } />
      <p className='font-bold text-black70%'>{ data.businessSectorList }</p>
    </>
  )
}

MobileContent.propTypes = {
  data: PropTypes.object.isRequired
}

function DesktopContent({ data }) {
  const decodedAddress = urlDecode( data.address_address1 );
  const fundingString = data.funding === 'not applicable' ? 'Funding N/A' : urlDecode(data.funding);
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
        <div className='flex w-1/2 lg:w-1/3 items-center'>
          <MdLocationOn className='h-10 w-10 mr-2' />
          <p className='hidden md:block text-md'>{ decodedAddress }</p>
        </div>
        <div className='flex hidden lg:flex w-1/3 items-center'>
          <img
            src={ moneyIcon }
            alt='money icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p className='text-md'>{ fundingString }</p>
        </div>
        <div className='flex w-1/2 lg:w-1/3 items-center'>
          <FaUsers className='h-10 w-10 mr-2' />
          <p className='hidden md:block text-md'>{ employeeString }</p>
        </div>
      </div>
      <p className='font-bold text-md'>Business Sectors: 
        <span className='ml-2 font-normal'>{ data.businessSectorList }</span>
      </p>
    </>
  )
}

DesktopContent.propTypes = {
  data: PropTypes.object.isRequired
}

export default function BullhornCompanyContent({ data, isMobile }) {
  let decodedName = urlDecode( data.name );
  if ( decodedName.includes('(mc)') ) { // Remove the ' (mc)' from the end of name if exists
    decodedName = decodedName.slice( 0, decodedName.length - 5 );
  }
  const businessSectorList = data.businessSectorList.replace( ',', ', ' ); // Add a space between commas

  data.name = decodedName;
  data.businessSectorList = businessSectorList;

  if ( isMobile ) {
    return <MobileContent data={ data } />
  } else {
    return <DesktopContent data={ data } />
  }
}

BullhornCompanyContent.propTypes = {
  data: PropTypes.shape({
    address_address1: PropTypes.string,
    businessSectorList: PropTypes.string,
    funding: PropTypes.string,
    name: PropTypes.string,
    numEmployees: PropTypes.string
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}