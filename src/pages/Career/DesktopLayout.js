import PropTypes from 'prop-types';
import { useState } from 'react';
import OtherCareers from './OtherCareers';
import featuredIcon from '../../assets/icons/pyramid.svg';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdOutlineLaptopMac as LaptopIcon } from 'react-icons/md';
import locationIcon from '../../assets/icons/placepin.svg';
import clockIcon from '../../assets/icons/clock.svg';
import postingAgeIcon from '../../assets/icons/calendar.svg';
import salaryIcon from '../../assets/icons/salary.svg';
import ApplyModal from '../../components/ApplyModal';
import FavoriteButton from '../../features/ResultCard/FavoriteButton';
import favoriteIconOutline from '../../assets/icons/Favorite-outline.svg';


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
  const [modalOpen, setModalOpen] = useState(false);
  const companyName = careerData.clientCorporation || '{companyName}';
  const skillList = careerData.skillList;

  return (<>
    <section className='relative bg-white max-w-400 px-xxl-3 py-xxl-2 border-2 border-disabled border-solid rounded-3xl mb-xxl-4'>
      {/* Header */}
      <div className='flex items-start'>
        <div className='test'>
          { renderLogo(careerData.company_logo) }
          <sub className='text-xxs text-zinc-700 font-roboto'>{ careerData.clientCorporation }</sub>
        </div>
        <div className='relative grow'>
          {/* Title */}
          <div className='flex gap-xl items-center test'>
            <h4 className='text-xl text-charcoal font-spaceGrotesk font-semibold leading-none'>{careerData.title}</h4>
            { renderFeaturedIcon(true) /* TODO: Switch to pass in careerData.isFeatured when back-end supports it */ }
            <img
              src={ favoriteIconOutline }
              className='w-20 absolute right-2 top-0'
            />
          </div>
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
          <div className='flex align-end justify-end'>
            { renderApplyIcon(role, setModalOpen) }
          </div>
        </div>
      </div>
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
      { renderSkillsSection(skillList) }
      { renderAboutCompanySection(careerData, companyName) }
      {/* Apply */}
      <div className='flex mt-xxl-4'>
        { renderApplyIcon(role, setModalOpen) }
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
        className='px-[24.5px] py-[7.5px] bg-royalBlue rounded-lg mt-8'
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

function renderFeaturedIcon(isFeatured) {
  if (!isFeatured) {
    return null;
  } else {
    return (
      <div className='flex gap-[10px] items-center px-m py-xxs bg-searchGreen rounded-full'>
        <img
          src={featuredIcon}
          alt='intulsa' />
        <p className='text-sm font-bold text-white'>InTulsa Featured</p>
      </div>
    )
  }
}
