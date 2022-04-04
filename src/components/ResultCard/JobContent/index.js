import PropTypes from 'prop-types';
import remoteIcon from '../assets/wifi-icon.webp';
import { MdLocationOn, MdAccessTime } from 'react-icons/md';
import { AiOutlineDollar } from 'react-icons/ai';
import Header from '../Header';

function MobileContent({ data }) {

  const remoteString = data.onSite ? 'Onsite' : 'Remote';
  return (
    <>
      <Header 
        company={data.clientCorporation} 
        location={remoteString} 
        isMobile={true} />
      <h3 className='text-lg whitespace-nowrap truncate'>{data.title}</h3>
      <h4 className='text-md text-black70%'>
        <span>{data.salary}<span className='mx-5'>|</span>{data.listingAge}</span>
      </h4>
    </>
  )
}

MobileContent.propTypes = {
  data: PropTypes.object.isRequired
}

function DesktopContent({ data }) {

  const locationString = `${data.address_city}, ${data.address_state}`;
  // const remoteString = data.onSite ? 'Onsite' : 'Remote';
  return (
    <>
      <Header 
        title={data.title} 
        isMobile={false} />
      {/* Middle Row */}
      <div className='flex'>
        <p className='w-1/3 hidden md:block'>{data.clientCorporation}</p>
        <div className='w-1/3 flex'>
          <AiOutlineDollar className='w-10 h-10 mr-2' />
          <p>{data.salary}</p>
        </div>
        <div className='w-1/3 flex'>
          <MdLocationOn className='w-10 h-10 mr-2' />
          <p>{locationString}</p>
        </div>
      </div>
      {/* Bottom Row */}
      <div className='flex'>
        <div className='w-1/3 flex'>
          <img
            src={remoteIcon}
            alt='remote icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p>{data.onSite}</p>
        </div>
        <div className='w-1/3 flex'>
          <MdAccessTime className='w-10 h-10 mr-2' />
          <p>{data.employmentType}</p>
        </div>
      </div>
    </>
  )
}

DesktopContent.propTypes = {
  data: PropTypes.object.isRequired
}

export default function JobCardContent({ data, isMobile }) {
  if ( !data.salary ) {
    data.salary = 'Not Listed';
  }
  data.clientCorporation = 'Company Name'; // TODO: API: Remove when clientCorporation is added to API

  if ( isMobile ) {
    return <MobileContent data={data} />
  } else {
    return <DesktopContent data={data} />
  }
}

JobCardContent.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    salary: PropTypes.string,
    listingAge: PropTypes.string,
    linkedin_url: PropTypes.string,
    jobs_count: PropTypes.number,
    clientCorporation: PropTypes.string,
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}