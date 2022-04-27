import PropTypes from 'prop-types';
import { BsCheckLg } from 'react-icons/bs';
import warmIcon from '../assets/bullseye.webp';
import { MdLocationOn } from 'react-icons/md';
import { formatCandidateData } from '../../../utils/formatFunctions';

function renderActive(isLooking) {
  if ( isLooking ) {
    return (
      <div className='flex items-center'>
        <BsCheckLg
          color='green'
          className='w-12 h-12 p-2.5 mx-2' 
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
  const formattedData = formatCandidateData(data);
  const name = formattedData.firstname + ' ' + formattedData.lastname;
  
  const headerWidthCalculation = 'max-w-[calc(100%_-_4rem)] ';
  const headerStyles = headerWidthCalculation + 'flex items-center text-md vw-640:font-bold vw-640:text-xl truncate mr-4 ';
  if ( isMobile ) {
    return (
      <>
        <h3 className={headerStyles}>
          { name }
        </h3>
        <h4 className='text-md text-black70%'>
          { formattedData.occupationString }
        </h4>
        <div className='flex'>
          <MdLocationOn
            className='w-8 h-8 mr-1' 
            color='lightGray'
          />
          <p className='font-bold'>{formattedData.address}</p>
        </div>
      </>
    )
  } else {
    return (
      <>
        <div className='flex relative vw-768:pt-4'>
          <h4 className={headerStyles}>
            { name }
          </h4>
          { /* Actively Looking or Warm Lead image */ }
          { renderActiveOrWarm(formattedData.isLooking, formattedData.isWarm)}
        </div>
        <p className='font-bold text-md text-black70%'>{formattedData.occupationString}</p>
        <div className='flex justify-between items-start text-black70%'>
          <div className='w-1/2 flex'>
            <MdLocationOn
              className='w-10 h-10 mr-1' 
              color='lightGray'
            />
            <p className='font-bold'>{formattedData.address}</p>
          </div>
          <div className='w-1/2 flex vw-768:pb-4'>
            <p className='text-sm font-bold'>Skills: 
              <span className='italic ml-2'>{formattedData.skills}</span>
            </p>
          </div>
        </div>
      </>
    )
  }
}

CandidateCardContent.propTypes = {
  type: PropTypes.string.isRequired,
  data: PropTypes.shape({
    firstname: PropTypes.string,
    lastname: PropTypes.string,
    linkedin_url: PropTypes.string,
    occupation: PropTypes.string,
    companyName: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    skills: PropTypes.string,
    school: PropTypes.string,
    isLooking: PropTypes.bool,
    isWarm: PropTypes.bool
  }).isRequired,
  isMobile: PropTypes.bool.isRequired
}