import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OtherCareers from './OtherCareers';
import bullhornIcon from '../../assets/images/bullhorn.webp';
import inTulsaIcon from '../../assets/images/inTulsa-logo.webp';
import { BsCheckLg } from 'react-icons/bs';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdOutlineLaptopMac as LaptopIcon } from 'react-icons/md';
import locationIcon from '../../assets/icons/placepin.svg';
import clockIcon from '../../assets/icons/clock.svg';
import postingAgeIcon from '../../assets/icons/calendar.svg';
import salaryIcon from '../../assets/icons/salary.svg';
import ApplyModal from '../../components/ApplyModal';
import FavoriteButton from '../../components/ResultCard/FavoriteButton';

const sectionHeaderStyles = 'font-spaceGrotesk font-semibold text-h4 text-charcoal mb-m ';
const hrStyles = 'mb-10 border-smokeGray ';

export default function DesktopLayout(props) {
  const {
    careerData,
    categoryString,
    addressString,
    salaryString,
    postingAge,
    role
  } = props.data;
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const companyName = careerData.clientCorporation || '{companyName}';
  
  return (<>
    <section className='relative bg-white max-w-400 px-xxl-3 py-xxl-2 border-2 border-disabled border-solid rounded-3xl mb-xxl-4'>
      {/* Header */}
      <div className='flex items-start'>
        { renderLogo(careerData.company_logo) }
        <div className='relative grow'>
          {/* Title */}
          <h4 className='grow text-xl text-charcoal font-spaceGrotesk font-semibold leading-none'>{careerData.title}</h4>
          {/* Expertise */}
          <p className='text-royalBlue font-spaceGrotesk font-semibold mt-xl'>{categoryString}</p>
          {/* First row icons */}
          <div className='w-full flex items-center mt-xl'>
            {/* Location */}
            <div className='w-1/3 flex items-center'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Remote/Onsite/Hybrid */}
            <div className='w-1/3 flex items-center'>
              <LaptopIcon
                className='fill-midGrey h-8 w-8 mr-5' />
              <p className='text-textBlack'>{careerData.onSite}</p>
            </div>
            {/* Posting age */}
            <div className='w-1/3 flex items-center pr-4'>
              <img 
                src={postingAgeIcon}
                className='h-11 mr-5' />
              <p className='text-textBlack'>{postingAge}</p>
            </div>
          </div>
          {/* Second row icons */}
          <div className='w-full flex items-center mt-xl'>
            {/* Employment Type */}
            <div className='w-1/3 flex items-center'>
              <img 
                src={clockIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{careerData.employmentType}</p>
            </div>
            {/* Salary */}
            <div className='w-1/2 flex items-center pr-4'>
              <img 
                src={salaryIcon}
                className='h-11 mr-5' />
              <p className='text-textBlack'>{salaryString}</p>
            </div>
          </div>
          <span className='absolute -bottom-s right-0'>
            { renderApplyIcon(role, setModalOpen) }
          </span>
        </div>
      </div>
      { renderStatusSection(careerData, role) }
      <FavoriteButton 
        type='job'
        data={careerData}
      />
    </section>
    <section className='bg-white max-w-400 p-xxl-4 border-2 border-disabled border-solid rounded-3xl mb-xxl-4'>
      {/* Job Description */}
      <h4 className={sectionHeaderStyles}>Job Description</h4>
      <p 
        className='font-spaceGrotesk text-textBlack text-md mb-10'
        dangerouslySetInnerHTML={{ __html: careerData.description }}
      />
      { renderAboutCompanySection(careerData, companyName) }
      {/* Apply */}
      <div className='flex mt-xxl-4'>
        { renderApplyIcon(role, setModalOpen) }
        <button
          className='text-royalBlue text-lg border border-royalBlue border-solid px-14 py-6 rounded-lg ml-10'
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </div>
      { renderApplyModal(modalOpen, setModalOpen, careerData.id) }
    </section>
    <OtherCareers careerData={careerData} />
  </>)
}

DesktopLayout.propTypes = {
  data: PropTypes.shape({
    careerData: PropTypes.object.isRequired,
    categoryString: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    addressString: PropTypes.string.isRequired,
    postingAge: PropTypes.string.isRequired,
    salaryString: PropTypes.string.isRequired,
  }).isRequired
}

function renderLogo( logo ) {
  if ( !logo ) {
    return <div className='w-48 h-48 flex justify-center items-center border border-smokeGray border-solid object-contain mr-10'>
      <CareerIcon className='w-30 h-30 fill-royalBlue' />
    </div>
  }
  return <img 
    src={logo} 
    className='w-48 h-48 object-contain mr-10'
  />
}

function renderStatusSection(careerData, role) {
  const allFalsey = !careerData.source && !careerData.isFeatured && (!careerData.status !== 'Active');
  if (role !== 'coordinator' || allFalsey) {
    return null;
  }
  return (<>
    {/* Status */}
    <div>
      <h4 className={sectionHeaderStyles}>Status</h4>
      <div className='flex mb-16'>
        { renderActiveIcon(careerData.status) }
        { renderBullhornIcon(careerData.source) }
        { renderFeaturedIcon(careerData.isFeatured) }
      </div>
    </div>
  </>)
}

function renderAboutCompanySection(careerData, companyName) {
  const headerString = `About ${companyName}`;
  return (<>
    <hr className={hrStyles} />
    {/* About Company */}
    <h4 className={sectionHeaderStyles}>{headerString}</h4>
    <p 
      className='font-spaceGrotesk text-textBlack text-md mb-5'
      dangerouslySetInnerHTML={{ __html: careerData.description }}
    />
  </>)
}

function renderApplyIcon(role, setModalOpen) {
  function openModal() {
    setModalOpen(true);
  }
  
  if (role !== 'coordinator' && role !== 'company') {
    return (
      <button 
        className='px-[24.5px] py-[7.5px] bg-royalBlue rounded-lg'
        onClick={openModal}
      >
        <span className='text-white text-lg'>Apply Now</span>
      </button>
    )
  } else {
    return null;
  } 
}

function renderApplyModal(modalOpen, setModalOpen, id) {
  return <ApplyModal
    isOpen={modalOpen}
    setIsOpen={setModalOpen}
    jobId={id}
  />
}

function renderActiveIcon(status) {
  if (status !== 'Active') {
    return null;
  }
  return (
    <div className='flex items-center mr-20'>
      <BsCheckLg
        color='green'
        className='w-8 h-8 mx-2' 
      />
      <p className='font-bold text-xl text-darkGreen'>Active</p>
    </div>
  )
}

function renderBullhornIcon(source) {
  if (source !== 'bullhorn') {
    return null;
  }
  return (
    <img 
      src={bullhornIcon} 
      alt='bullhorn' 
      className='h-16 w-24 mr-20' />
  )
}

function renderFeaturedIcon(isFeatured) {
  if (!isFeatured) {
    return null;
  } else {
    return (
      <div className='flex items-center mr-20'>
        <img 
          src={inTulsaIcon} 
          alt='intulsa' 
          className='mr-2' />
        <p className='text-xl font-bold text-cyan'>Featured</p>
      </div>
    )
  }
}