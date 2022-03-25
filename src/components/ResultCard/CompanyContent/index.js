import PropTypes from 'prop-types';
import jobIcon from '../assets/job-icon.webp';
import linkedinIcon from '../assets/linkedIn-black.webp';
import Header from '../Header';

function MobileContent({ data }) {
  
  const locationString = `${data.address_city}, ${data.address_state}`;
  return (
    <>
      <Header 
        company={data.company} 
        location={locationString} 
        isMobile={true} />
      <h3 className='text-lg'>{data.title}</h3>
      <div className='flex justify-between xs:justify-start text-md text-black70%'>
        <a
          className='flex xs:w-59%'
          href={data.linkedin_url}>
          <img
            src={jobIcon}
            alt='job icon'
            className='max-w-9 max-h-9 mr-2' />
          <p className='font-bold'>{data.jobs_count} Active Jobs</p>
        </a>
        <div className='flex'>
          <span className='ml-3 mr-5'>|</span>
          <img
            src={linkedinIcon}
            alt='linkedIn icon'
            className='max-w-10 max-h-10 mr-2' />
        </div>
      </div>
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
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired
}

function DesktopContent({ data }) {

  const locationString = `${data.address_city}, ${data.address_state}`;
  return (
    <>
      <Header 
        title={data.title} 
        isMobile={false} />
      <div
        id='middle-row'
        className='flex justify-between'
      >
        <p className='w-1/4 hidden md:block '>{locationString}</p>
        <div className='w-40% flex'>
          <img
            src={jobIcon}
            alt='job icon'
            className='max-w-9 max-h-9 mr-2' 
          />
          <p className=''>{data.jobs_count} Active Jobs</p>
        </div>
        <div className='w-1/3 flex'>
          <img
            src={linkedinIcon}
            alt='linkedIn icon'
            className='max-w-10 max-h-10 mr-2' 
          />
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
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired
}

export default function CompanyContent({ data, isMobile }) {
  if ( isMobile ) {
    return <MobileContent data={data} />
  } else {
    return <DesktopContent data={data} />
  }
}

CompanyContent.propTypes = {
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