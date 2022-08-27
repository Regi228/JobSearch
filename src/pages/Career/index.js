import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import bullhornIcon from '../../assets/images/bullhorn.webp';
import inTulsaIcon from '../../assets/images/inTulsa-logo.webp';
import { BsCheckLg } from 'react-icons/bs';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdOutlineLaptopMac as LaptopIcon } from 'react-icons/md';
import locationIcon from '../../assets/icons/placepin.svg';
import clockIcon from '../../assets/icons/clock.svg';
import { getJobById } from '../../services/API';
import ApplyModal from '../../components/ApplyModal';
import LoadingSpinner from '../../components/LoadingSpinner';
import AuthService from '../../services/auth';
import urlDecode from '../../utils/urlDecode';
import { buildCareerAddress } from '../../utils/formatFunctions';
import BackButton from '../../components/BackButton';
import DetailsHeader from '../../components/DetailsHeader';

const sectionHeaderStyles = 'font-spaceGrotesk font-semibold text-xl text-textBlack mb-6 ';
const hrStyles = 'mb-10 border-smokeGray ';

export default function CareerPage() {
  const role = AuthService.getUserRole();
  const navigate = useNavigate();
  /* STATE */
  const { id } = useParams();
  const [careerData, setCareerData] = useState({});
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(async () => {
    const career = await getJobById(id);
    // Decode url encoded properties on career
    career.title = urlDecode(career.title);
    career.description = urlDecode(career.description);

    setCareerData({ ...career });
  }, []);
  
  const addressString = buildCareerAddress(careerData.city, careerData.state);
  const salaryString = careerData.salary ? careerData.salary : 'Not Listed';

  if ( !careerData.id ) { return <LoadingSpinner /> }
  return (<div className='ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0'>
    <DetailsHeader type='career' />
    <BackButton />
    <section className='bg-white max-w-400 p-16 border-2 border-midGrey border-solid rounded-3xl mb-26'>
      {/* Header */}
      <div className='flex items-start'>
        { renderLogo(careerData.company_logo) }
        <div className='grow'>
          {/* Title */}
          <h4 className='grow text-h4 text-textBlack font-spaceGrotesk font-semibold leading-none'>{careerData.title}</h4>
          {/* Expertise */}
          <p className='text-royalBlue font-spaceGrotesk font-semibold mt-4'>{careerData.company_name}</p>
          {/* First row icons */}
          <div className='w-full flex items-center mt-4'>
            {/* Location */}
            <div className='w-1/3 flex items-center'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Employement Type */}
            <div className='w-1/3 flex items-center'>
              <img 
                src={clockIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{careerData.employmentType}</p>
            </div>
            {/* Remote/Onsite/Hybrid */}
            <div className='w-1/3 flex items-center'>
              <LaptopIcon
                className='fill-midGrey h-8 w-8 mr-5' />
              <p className='text-textBlack'>{careerData.onSite}</p>
            </div>
          </div>
          {/* Second row icons */}
          <div className='w-full flex items-center mt-8 mb-15'>
            {/* Location */}
            <div className='w-1/3 flex'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Location */}
            <div className='w-1/3 flex'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Location */}
            <div className='w-1/3 flex'>
              <img 
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
          </div>
        </div>
      </div>
      { renderStatusSection(careerData, role) }
      <hr className={hrStyles} />
      {/* Job Description */}
      <h4 className={sectionHeaderStyles}>Job Description</h4>
      <p 
        className='font-spaceGrotesk text-textBlack text-md mb-10'
        dangerouslySetInnerHTML={{ __html: careerData.description }}
      />
      <hr className={hrStyles} />
      {/* Salary */}
      <h4 className={sectionHeaderStyles}>Salary Range</h4>
      <p className='font-spaceGrotesk text-textBlack text-md mb-10'>{ salaryString }</p>
      { renderAboutCompanySection(careerData, role) }
      <hr className={hrStyles} />
      {/* Apply */}
      <div className='flex mt-26'>
        { renderApplyIcon(role, setModalOpen) }
        <button
          className='text-royalBlue text-lg border border-royalBlue border-solid px-14 py-6 rounded-lg ml-10'
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </div>
      { renderApplyModal(modalOpen, setModalOpen, id) }
    </section>
  </div>)
}

function renderLogo( logo ) {
  if ( !logo ) {
    return <div className='w-50 h-50 flex justify-center items-center border border-smokeGray border-solid object-contain mr-10'>
      <CareerIcon className='w-30 h-30 fill-royalBlue' />
    </div>
  }
  return <img 
    src={logo} 
    className='w-50 h-50 object-contain mr-10'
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

function renderAboutCompanySection(careerData, role) {
  if (role !== 'candidate') {
    return null;
  }
  const headerString = `About ${careerData.clientCorporation}`;
  return (<>
    <hr className={hrStyles} />
    {/* About Company */}
    <h4 className={sectionHeaderStyles}>{headerString}</h4>
    <p 
      className='font-spaceGrotesk text-textBlack text-md mb-10'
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
        className='px-14 py-6 bg-royalBlue rounded-lg'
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