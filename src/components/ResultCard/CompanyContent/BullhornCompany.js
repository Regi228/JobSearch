import PropTypes from 'prop-types';
import { MdLocationOn } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import moneyIcon from '../assets/money-icon.webp';
import Header from '../Header';

function MobileContent({ data }) {
  const slicedName = data.name.slice(0, data.name.length - 5); // removes the ' (mc)' from the end of each Getro company name
  const businessSectorList = data.businessSectorList.replace(',', ', '); // Add a space between commas
  return (
    <>
      <Header 
        company={slicedName} 
        location={data.address_address1} 
        isMobile={true} />
      <p className='font-bold text-black70%'>{businessSectorList}</p>
    </>
  )
}

MobileContent.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    address_address1: PropTypes.string.isRequired,
    businessSectorList: PropTypes.string.isRequired,
  }).isRequired
}

function DesktopContent({ data }) {
  const slicedName = data.name.slice(0, data.name.length - 5); // removes the ' (mc)' from the end of each Getro company name
  const businessSectorList = data.businessSectorList.replace(',', ', '); // Add a space between commas
  const fundingString = data.funding === 'not applicable' ? 'Funding N/A' : data.funding;
  const employeeString = data.numEmployees ? `${data.numEmployees} Employees` : 'Employees N/A';
  return (
    <>
      <Header 
        title={slicedName} 
        isMobile={false} />
      <div
        id='middle-row'
        className='flex justify-between'
      >
        <div className='flex w-1/2 lg:w-1/3 items-center'>
          <MdLocationOn className='h-10 w-10 mr-2' />
          <p className='hidden md:block text-md'>{data.address_address1}</p>
        </div>
        <div className='flex hidden lg:flex w-1/3 items-center'>
          <img
            src={moneyIcon}
            alt='money icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p className='text-md'>{fundingString}</p>
        </div>
        <div className='flex w-1/2 lg:w-1/3 items-center'>
          <FaUsers className='h-10 w-10 mr-2' />
          <p className='hidden md:block text-md'>{employeeString}</p>
        </div>
      </div>
      <p className='font-bold text-md'>Business Sectors: 
        <span className='ml-2 font-normal'>{ businessSectorList }</span>
      </p>
    </>
  )
}

DesktopContent.propTypes = {
  data: PropTypes.object.isRequired
}

export default function BullhornCompanyContent({ data, isMobile }) {
  console.log(data);
  if ( isMobile ) {
    return <MobileContent data={data} />
  } else {
    return <DesktopContent data={data} />
  }
}

BullhornCompanyContent.propTypes = {
  data: PropTypes.shape({
    address_address1: PropTypes.string.isRequired,
    businessSectorList: PropTypes.string.isRequired,
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}