import PropTypes from 'prop-types';
import jobIcon from '../assets/job-icon.webp';
import linkedinIcon from '../assets/linkedIn-black.webp';
import Header from '../Header';

function MobileContent({ data }) {
  return (
    <>
      <Header 
        company={data.company} 
        location={data.location} 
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
        <p className='w-1/4 hidden md:block font-bold'>{data.location}</p>
        <a
          className='w-40% flex'
          href='#'>
          <img
            src={jobIcon}
            alt='job icon'
            className='max-w-9 max-h-9 mr-2' 
          />
          <p className='font-bold'>{data.jobs_count} Active Jobs</p>
        </a>
        <a
          className='w-1/3 flex'
          href={data.linkedin_url}>
          <img
            src={linkedinIcon}
            alt='linkedIn icon'
            className='max-w-10 max-h-10 mr-2' 
          />
        </a>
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