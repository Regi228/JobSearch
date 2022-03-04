import PropTypes from 'prop-types';
// import moneyIcon from '../assets/money-icon.webp';
// import remoteIcon from '../assets/wifi-icon.webp';
import universityIcon from '../assets/university-icon.webp';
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
          <h4 className='flex items-center text-md sm:font-bold sm:text-xl'>
            { data.firstName + ' ' + data.lastName }
            <a
              className='w-1/3 flex'
              href={data.linkedin_url}>
              <img
                src={linkedinIcon}
                alt='linkedIn icon'
                className='max-w-12 max-h-12 ml-4' 
              />
            </a>
          </h4>
          { /* Actively Looking or Warm Lead image */ }
        </div>
        <p className='hidden md:block font-bold text-md text-black70%'>{data.occupation + ' @ ' + data.companyName}</p>
        <div className='flex justify-between items-start text-black70%'>
          <div className='w-1/4 flex'>
            <img
              src={locationIcon}
              alt='location icon'
              className='max-w-10 max-h-10' 
            />
            <p className='font-bold text-sm'>{data.address_city + ', ' + data.address_state}</p>
          </div>
          <div className='w-1/2 flex'>
            <p className='text-sm font-bold'>Skills: <span className='text-cyan'>{data.skillSet}</span></p>
          </div>
          <div className='w-1/4 flex'>
            <img
              src={universityIcon}
              alt='university icon'
              className='max-w-10 max-h-10 mr-2' 
            />
            <p className='text-sm font-bold'>{data.school}</p>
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
    address_city: PropTypes.string,
    address_state: PropTypes.string,
    skillSet: PropTypes.string,
    school: PropTypes.string
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}