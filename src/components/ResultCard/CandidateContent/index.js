import PropTypes from 'prop-types';
import universityIcon from '../assets/university-icon.webp';
import linkedinIcon from '../assets/linkedIn-black.webp';
import greenCheckmark from '../assets/green-check.webp';
import warmIcon from '../assets/bullseye.webp';
import locationIcon from '../../../assets/images/location-icon.webp';

function renderActive(isLooking) {
  if ( isLooking ) {
    return (
      <div className='flex items-center'>
        <img
          src={greenCheckmark}
          alt='checkmark'
          className='max-w-12 max-h-12 mx-2' 
        />
        <p className='font-bold text-sm text-darkGreen'>Actively Looking</p>
      </div>
    )
  }
}

function renderWarm(isWarm) {
  if ( isWarm ) {
    return (
      <div className='flex items-center'>
        <img
          src={warmIcon}
          alt='warm lead'
          className='max-w-12 max-h-12 mx-2' 
        />
        <p className='font-bold text-sm text-cyan'>Warm Lead</p>
      </div>
    )
  }
}

function renderActiveOrWarm(isLooking, isWarm) {
  return (
    <div className='flex flex-col absolute left-2/3'>
      {renderActive(isLooking)}
      {renderWarm(isWarm)}
    </div>
  )
}

export default function CandidateCardContent({ data, isMobile }) {
  const headerWidthCalculation = 'max-w-[calc(100%_-_4rem)] ';
  const headerStyles = headerWidthCalculation + 'flex items-center text-md sm:font-bold sm:text-xl truncate mr-4 ';
  if ( isMobile ) {
    return (
      <>
        <h3 className={headerStyles}>
          { data.firstName + ' ' + data.lastName }
        </h3>
        <h4 className='text-md text-black70%'>
          { data.occupation + ' @ ' + data.companyName }
        </h4>
      </>
    )
  } else {
    return (
      <>
        <div className='flex relative'>
          <div className='flex w-2/3'>
            <h4 className={headerStyles}>
              { data.firstName + ' ' + data.lastName }
            </h4>
            <a
              className='flex w-12 h-12'
              href={data.linkedin_url}>
              <img
                src={linkedinIcon}
                alt='linkedIn icon'
                className='w-12 h-12' 
              />
            </a>
          </div>
          { /* Actively Looking or Warm Lead image */ }
          { renderActiveOrWarm(data.isLooking, data.isWarm)}
        </div>
        <p className='hidden md:block font-bold text-md text-black70%'>{data.occupation + ' @ ' + data.companyName}</p>
        <div className='flex justify-between items-start text-black70%'>
          <div className='w-1/4 flex'>
            <img
              src={locationIcon}
              alt='location icon'
              className='max-w-10 max-h-10 mr-1' 
            />
            <p className='font-bold text-sm'>{data.address_city + ', ' + data.address_state}</p>
          </div>
          <div className='w-1/2 flex'>
            <p className='text-sm font-bold'>Skills: 
              <span className='italic ml-2'>{data.skillSet}</span>
            </p>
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
    school: PropTypes.string,
    isLooking: PropTypes.bool,
    isWarm: PropTypes.bool
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}