import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OtherCareers from './OtherCareers';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdOutlineLaptopMac as LaptopIcon } from 'react-icons/md';
import locationIcon from '../../assets/icons/placepin.svg';
import clockIcon from '../../assets/icons/clock.svg';
import postingAgeIcon from '../../assets/icons/calendar.svg';
import salaryIcon from '../../assets/icons/salary.svg';
import ApplyModal from '../../components/ApplyModal';
import FavoriteButton from '../../features/ResultCard/FavoriteButton';
import favoriteIconOutline from '../../assets/icons/Favorite-outline.svg';

const sectionHeaderStyles = 'font-spaceGrotesk font-semibold text-xl text-charcoal mb-4 ';
const hrStyles = 'mb-10 border-midGrey ';

export default function MobileLayout(props) {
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
  const skillList = careerData.skillList;

  return (<>
    <section className='relative bg-white max-w-400 px-xl py-xxl border-2 border-disabled border-solid rounded-3xl mb-26'>
      {/* Header */}
      <div className='flex flex-col items-start'>
        { renderLogo(careerData.company_logo) }
        <img
          src={ favoriteIconOutline }
          className='w-20 absolute right-4 top-8'
        />
        <p className='text-xxs text-zinc-700 font-roboto mt-6'>{ careerData.clientCorporation }</p>
        <div className='w-full'>
          {/* Title */}
          <h6 className='grow text-xl text-legal-bg font-spaceGrotesk font-semibold leading-none my-2'>{careerData.title}</h6>
          {/* Expertise */}
          <p className='text-royalBlue font-spaceGrotesk font-semibold mt-s'>{categoryString}</p>
          {/* First row icons */}
          <div className='w-full flex items-center mt-xxl mb-m'>
            {/* Location */}
            <div className='flex w-1/2 items-center'>
              <img
                src={locationIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{addressString}</p>
            </div>
            {/* Remote/Onsite/Hybrid */}
            <div className='flex w-1/2 items-center'>
              <LaptopIcon
                className='fill-midGrey h-8 w-8 mr-5' />
              <p className='text-textBlack'>{careerData.onSite}</p>
            </div>
          </div>
          {/* Second row icons */}
          <div className='w-full flex items-center mt-8 mb-m'>
            {/* Posting age */}
            <div className='w-1/2 flex items-center pr-4'>
              <img
                src={postingAgeIcon}
                className='h-11 mr-5' />
              <p className='text-textBlack'>{postingAge}</p>
            </div>
            {/* Employement Type */}
            <div className='w-1/2 flex items-center'>
              <img
                src={clockIcon}
                className='h-8 mr-5' />
              <p className='text-textBlack'>{careerData.employmentType}</p>
            </div>
          </div>
          {/* Third row icons */}
          <div className='w-full flex items-center mt-8 mb-m'>
            {/* Salary */}
            <div className='w-1/2 flex items-center pr-4'>
              <img
                src={salaryIcon}
                className='h-11 mr-5' />
              <p className='text-textBlack'>{salaryString}</p>
            </div>
          </div>
        </div>
      </div>
      <FavoriteButton
        type='job'
        data={careerData}
      />
      <hr className={hrStyles} />
      {/* Job Description */}
      <h4 className={sectionHeaderStyles}>Job Description</h4>
      <p
        className='font-spaceGrotesk text-textBlack text-md mb-6'
        dangerouslySetInnerHTML={{ __html: careerData.description }}
      />
      { renderSkillsSection(skillList) }
      { renderAboutCompanySection(careerData, role) }
      {/* Apply */}
      <div className='flex mt-6'>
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

MobileLayout.propTypes = {
  data: PropTypes.shape({
    careerData: PropTypes.object.isRequired,
    categoryString: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    postingAge: PropTypes.string.isRequired,
    addressString: PropTypes.string.isRequired,
    salaryString: PropTypes.string.isRequired,
  }).isRequired
}

function renderLogo( logo ) {
  if ( !logo ) {
    return <div className='w-36 h-36 flex justify-center items-center border border-smokeGray border-solid object-contain mr-10'>
      <CareerIcon className='w-24 h-24 fill-royalBlue' />
    </div>
  }
  return <img
    src={logo}
    className='w-36 h-36 object-contain mr-10'
  />
}

function renderAboutCompanySection(careerData, role) {
  if (role !== 'candidate' || !careerData.company_description) {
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
    <hr className={hrStyles} />
  </>)
}

function renderSkillsSection({skillList}) {
  return(<>
    <hr className={hrStyles} />
    {/* Skills Required */}
    <h4 className={sectionHeaderStyles}>Skills Required</h4>
    <SkillsList items={skillList} />
  </>)
}
function SkillsList({items}) {
  if( !items ) {
    return (
      <ul className='list-disc ml-8 mb-20'>
        <li>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</li>
        <li>Lorem Ipsum has been the industries standard dummy text ever since the 1500s</li>
        <li>when an unknown printer took a galley of type and scrambled it to make a type specimen book.</li>
      </ul>
    )
  }
  return (
    <ul className='list-disc ml-8 mb-20'>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}
SkillsList.propTypes = {
  items: PropTypes.array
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
