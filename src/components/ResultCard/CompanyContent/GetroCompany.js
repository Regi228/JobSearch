import PropTypes from 'prop-types';
import jobIcon from '../assets/job-icon.webp';
import linkedinIcon from '../assets/linkedIn-black.webp';
import Header from '../Header';
import urlDecode from '../../../utils/urlDecode';

function MobileContent({ data }) {
  
  const locationString = `${data.address_city}, ${data.address_state}`;
  return (
    <>
      <Header 
        company={data.name} 
        location={locationString} 
        isMobile={true} />
      <h3 className='text-lg'>{data.title}</h3>
      <div className='flex justify-between xs:justify-start text-md text-black70%'>
        <div className='flex xs:w-59%'>
          <img
            src={jobIcon}
            alt='job icon'
            className='max-w-9 max-h-9 mr-2' />
          <p className='font-bold'>{data.jobs_count} Active Jobs</p>
        </div>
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
    jobs_count: PropTypes.string,
    name: PropTypes.string,
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired
}

function DesktopContent({ data }) {
  const nameString = urlDecode(data.name);
  console.log(data.locations);
  const locationString = `${data.address_city}, ${data.address_state}`;
  const jobCountString = data.jobs_count ? `${data.jobs_count} Active Jobs`: 'Active Jobs N/A';
  return (
    <>
      <Header 
        title={nameString} 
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
          <p>{jobCountString}</p>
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
    jobs_count: PropTypes.string,
    name: PropTypes.string,
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    locations: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired
}

export default function GetroCompanyContent({ data, isMobile }) {
  console.log('GetroCompanyContent data: ', data);
  if ( isMobile ) {
    return <MobileContent data={data} />
  } else {
    return <DesktopContent data={data} />
  }
}

GetroCompanyContent.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    salaryRange: PropTypes.string,
    listingAge: PropTypes.string,
    linkedin_url: PropTypes.string,
    jobs_count: PropTypes.string,
    name: PropTypes.string,
    location: PropTypes.string,
    specialty: PropTypes.string
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}