import PropTypes from 'prop-types';
import moneyIcon from '../../assets/images/money-icon.png';
import remoteIcon from '../../assets/images/wifi-icon.png';
import calendarIcon from '../../assets/images/calendar-icon.png';
import jobIcon from '../../assets/images/job-icon.png';
import linkedinIcon from '../../assets/images/linkedIn-black.png';
import useWindowDimensions from '../../hooks/windowDimensions';

function DesktopCard({ type, data }) {
  return (
    <article className='flex font-roboto items-center w-full h-62 shadow-resultCardShadow rounded-2xl py-12 mb-16'>
      <div className='w-30% flex justify-center'>
        <img
          src={data.logo}
          alt={`${data.company} logo`}
          className='max-w-85% max-h-40' />
      </div>
      <div
        id="listing-details"
        className="flex flex-col h-full justify-between items-between w-70%">
        <h3 className='font-bold text-xl'>{data.title}</h3>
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
                  className='max-w-10 max-h-10' />
                <p>{data.salaryRange}</p>
              </div>
              <div className='w-1/4 flex'>
                <img
                  src={remoteIcon}
                  alt='remote icon'
                  className='max-w-10 max-h-10 mr-2' />
                <p>{data.location}</p>
              </div>
              <div className='w-1/4 flex'>
                <img
                  src={calendarIcon}
                  alt='calendar icon'
                  className='max-w-10 max-h-10 mr-2' />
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
                  className='max-w-9 max-h-9 mr-2' />
                <p className='font-bold'>{data.jobs_count} Active Jobs</p>
              </a>
              <a
                className='w-1/3 flex'
                href={data.linkedin_url}>
                <img
                  src={linkedinIcon}
                  alt='linkedIn icon'
                  className='max-w-10 max-h-10 mr-2' />
              </a>
            </>
          }
        </div>
        <p>Career Specialty: <a
          href='#'
          className='text-cyan'>{data.specialty}</a></p>
      </div>
    </article>
  )
}

DesktopCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired
}

function MobileCard({ type, data }) {
  return (
    <article className='flex items-center w-full h-44 shadow-resultCardShadow rounded-2xl py-8 px-6 mb-16'>
      <div className='w-25% h-full flex justify-center mr-6'>
        <img
          src={data.logo}
          alt={`${data.company} logo`}
          className='object-contain' />
      </div>
      <div className='font-bold w-70%'>
        <h4 className='text-md text-black70%'>{data.company}, {data.location}</h4>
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
      </div>
    </article>
  )
}

MobileCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired
}

export default function ResultCard( { type, data } ) {
  const { width } = useWindowDimensions();

  return width < 640 ? <MobileCard
    type={type}
    data={data} /> : <DesktopCard
    type={type}
    data={data} />
}

ResultCard.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired
}
