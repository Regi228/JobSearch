import PropTypes from 'prop-types';
import moneyIcon from './assets/money-icon.webp';
import remoteIcon from './assets/wifi-icon.webp';
import calendarIcon from './assets/calendar-icon.webp';
import jobIcon from './assets/job-icon.webp';
import linkedinIcon from './assets/linkedIn-black.webp';
import useWindowDimensions from '../../hooks/windowDimensions';

function CardContent({ type, data, isMobile }) {

  if ( isMobile ) {
    return (
      <>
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

CardContent.propTypes = {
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

export default function ResultCard( { type, data } ) {
  const { width } = useWindowDimensions();
  const isMobile = width < 640;

  return (
    <article className='flex items-center sm:font-roboto w-full h-44 sm:h-62 shadow-resultCardShadow rounded-2xl py-8 sm:py-12 px-6 mb-16'>
      <div className='w-25% flex h-full justify-center mr-6'>
        <img
          src={data.logo}
          alt={`${data.company} logo`}
          className='object-contain' 
        />
      </div>
      <div className='w-70% font-bold sm:font-normal sm:flex sm:flex-col sm:h-full sm:justify-between'>
        <h4 className='text-md text-black70% sm:font-bold sm:text-xl'>{isMobile ? `${data.company}, ${data.location}`: data.title }</h4>
        <CardContent
          type={type}
          data={data}
          isMobile={isMobile}
        />
      </div>
    </article>
  )
}

ResultCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    logo: PropTypes.string,
    company: PropTypes.string,
    location: PropTypes.string,
    title: PropTypes.string,
  }).isRequired
}