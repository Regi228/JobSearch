import PropTypes from 'prop-types';
import moneyIcon from '../assets/money-icon.webp';
import remoteIcon from '../assets/wifi-icon.webp';
import calendarIcon from '../assets/calendar-icon.webp';
import Header from '../Header';

function MobileContent({ data }) {
  return (
    <>
      <Header 
        company={data.company} 
        location={data.location} 
        isMobile={true} />
      <h3 className='text-lg'>{data.title}</h3>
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
    location: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired
}

function DesktopContent({ data }) {
  return (
    <>
      <Header 
        title={data.title} 
        isMobile={false} />
      <div
        id='middle-row'
        className='flex justify-between'
      >
        <p className='w-1/4 hidden md:block'>{data.company}</p>
        <div className='w-1/4 flex'>
          <img
            src={moneyIcon}
            alt='money icon'
            className='max-w-10 max-h-10' 
          />
          <p>{data.salaryRange}</p>
        </div>
        <div className='w-1/4 flex'>
          <img
            src={remoteIcon}
            alt='remote icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p>{data.location}</p>
        </div>
        <div className='w-1/4 flex'>
          <img
            src={calendarIcon}
            alt='calendar icon'
            className='max-w-10 max-h-10 mr-2' 
          />
          <p>{data.listingAge}</p>
        </div>
      </div>
      <p>Career Specialty: 
        <a
          href='#'
          className='text-cyan'>{data.specialty}
        </a>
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
    location: PropTypes.string,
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
    location: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}