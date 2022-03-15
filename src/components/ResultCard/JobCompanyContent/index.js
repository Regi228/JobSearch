import PropTypes from 'prop-types';
import moneyIcon from '../assets/money-icon.webp';
import remoteIcon from '../assets/wifi-icon.webp';
import calendarIcon from '../assets/calendar-icon.webp';
import jobIcon from '../assets/job-icon.webp';
import linkedinIcon from '../assets/linkedIn-black.webp';

function Header({ isMobile, company, location, title }) {
  return (
    <h4 className='text-md text-black70% sm:font-bold sm:text-xl'>{isMobile ? `${company}, ${location}`: title }</h4>
  )
}

Header.propTypes = {
  isMobile: PropTypes.bool.isRequired,
  company: PropTypes.string,
  location: PropTypes.string,
  title: PropTypes.string
}

export default function JobCompanyCardContent({ type, data, isMobile }) {

  if ( isMobile ) {
    return (
      <>
        <Header 
          company={data.company} 
          location={data.location} 
          isMobile={isMobile} />
        <h3 className='text-lg'>{data.title}</h3>
        <h4 className='text-md text-black70%'>
          {type === 'job' ?
            <>
              <span>{data.salaryRange}<span className='mx-5'>|</span>{data.listingAge}</span>
            </>
            :
            <>
              <div className='flex justify-between xs:justify-start'>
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
          }
        </h4>
      </>
    )
  } else {
    return (
      <>
        <Header 
          title={data.title} 
          isMobile={isMobile} />
        <div
          id='middle-row'
          className='flex justify-between'>
          {type === 'job' ?
            <> 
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
            </>
            :
            <>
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
            </>
          }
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
}

JobCompanyCardContent.propTypes = {
  type: PropTypes.string.isRequired,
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