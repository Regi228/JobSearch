import PropTypes from 'prop-types';
import moneyIcon from '../assets/money-icon.webp';
import remoteIcon from '../assets/wifi-icon.webp';
import calendarIcon from '../assets/calendar-icon.webp';
import { MdLocationOn } from 'react-icons/md';
import Header from '../Header';

function MobileContent({ data }) {

  const remoteString = data.onSite ? 'Onsite' : 'Remote';
  return (
    <>
      <Header 
        company={data.company} 
        location={remoteString} 
        isMobile={true} />
      <h3 className='text-lg whitespace-nowrap truncate'>{data.title}</h3>
      <h4 className='text-md text-black70%'>
        <span>{data.salaryRange}<span className='mx-5'>|</span>{data.listingAge}</span>
      </h4>
    </>
  )
}

MobileContent.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    salaryRange: PropTypes.string,
    listingAge: PropTypes.string,
    linkedin_url: PropTypes.string,
    jobs_count: PropTypes.number,
    company: PropTypes.string,
    location_city: PropTypes.string,
    location_state: PropTypes.string,
    onSite: PropTypes.bool,
    specialty: PropTypes.string
  }).isRequired
}

function DesktopContent({ data }) {

  const locationString = `${data.location_city}, ${data.location_state}`;
  const remoteString = data.onSite ? 'Onsite' : 'Remote';
  return (
    <>
      <Header 
        title={data.title} 
        isMobile={false} />
      <div
        id='middle-row'
        className='flex justify-between'
      >
        <p className='w-1/5 hidden md:block'>{data.company}</p>
        <div className='w-1/5 flex'>
          <img
            src={moneyIcon}
            alt='money icon'
            className='max-w-10 max-h-10' 
          />
          <p>{data.salaryRange}</p>
        </div>
        <div className='w-1/5 flex'>
          <MdLocationOn className='w-10 h-10 mr-2' />
          <p>{locationString}</p>
        </div>
        <div className='w-1/5 flex'>
          <img
            src={remoteIcon}
            alt='remote icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p>{remoteString}</p>
        </div>
        <div className='w-1/5 flex'>
          <img
            src={calendarIcon}
            alt='calendar icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p>{data.listingAge}</p>
        </div>
      </div>
      <p>Career Specialty: 
        <span className='text-cyan'>{ data.specialty }</span>
      </p>
    </>
  )
}

DesktopContent.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    salaryRange: PropTypes.string,
    listingAge: PropTypes.string,
    linkedin_url: PropTypes.string,
    jobs_count: PropTypes.number,
    company: PropTypes.string,
    location_city: PropTypes.string,
    location_state: PropTypes.string,
    onSite: PropTypes.bool,
    specialty: PropTypes.string
  }).isRequired
}

export default function JobCompanyCardContent({ data, isMobile }) {

  if ( isMobile ) {
    return <MobileContent data={data} />
  } else {
    return <DesktopContent data={data} />
  }
}

JobCompanyCardContent.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    salaryRange: PropTypes.string,
    listingAge: PropTypes.string,
    linkedin_url: PropTypes.string,
    jobs_count: PropTypes.number,
    company: PropTypes.string,
    location_city: PropTypes.string,
    location_state: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}