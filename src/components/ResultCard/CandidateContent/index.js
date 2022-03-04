import PropTypes from 'prop-types';
// import moneyIcon from '../assets/money-icon.webp';
import remoteIcon from '../assets/wifi-icon.webp';
import calendarIcon from '../assets/calendar-icon.webp';
import jobIcon from '../assets/job-icon.webp';
import linkedinIcon from '../assets/linkedIn-black.webp';
import locationIcon from '../../../assets/images/location-icon.webp';

export default function CandidateCardContent({ type, data, isMobile }) {
  console.log('CandidateCardContent');
  if ( isMobile ) {
    return (
      <>
        <h3 className='text-lg'>{}</h3>
        <h4 className='text-md text-black70%'>
          {type === 'job' ?
            <>
              <span>{}<span className='mx-5'>|</span>{}</span>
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
                  <p className='font-bold'>{} Active Jobs</p>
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
        <div>
          <h4 className='text-md text-black70% sm:font-bold sm:text-xl'>
            { data.firstName + ' ' + data.lastName }
            <a
              className='w-1/3 flex'
              href={data.linkedin_url}>
              <img
                src={linkedinIcon}
                alt='linkedIn icon'
                className='max-w-10 max-h-10 mr-2' 
              />
            </a>
          </h4>
          { /* Actively Looking or Warm Lead image */ }
        </div>
        <div
          id='middle-row'
          className='flex justify-between'
        >
          <p className='w-1/4 hidden md:block'>{data.occupation + ' @ ' + data.companyName}</p>
          <div className='w-1/4 flex'>
            <img
              src={locationIcon}
              alt='location icon'
              className='max-w-10 max-h-10' 
            />
            <p>{}</p>
          </div>
          <div className='w-1/4 flex'>
            <img
              src={remoteIcon}
              alt='remote icon'
              className='max-w-10 max-h-10 mr-2' 
            />
            <p>{}</p>
          </div>
          <div className='w-1/4 flex'>
            <img
              src={calendarIcon}
              alt='calendar icon'
              className='max-w-10 max-h-10 mr-2' 
            />
            <p>{}</p>
          </div>
        </div>
      </>
    )
  }
}

CandidateCardContent.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    linkedin_url: PropTypes.string,
    occupation: PropTypes.string,
    companyName: PropTypes.string,
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}