import { useState, useEffect, useContext } from 'react';
import { useParams,Link } from 'react-router-dom';
import bullhornIcon from '../../assets/images/bullhorn.webp'
import inTulsaIcon from '../../assets/images/inTulsa-logo.webp'
import { FiEdit } from 'react-icons/fi';
import { BsBuilding, BsCheckLg } from 'react-icons/bs';
import { RiShareBoxLine } from 'react-icons/ri';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdLocationOn } from 'react-icons/md';
import { HiWifi } from 'react-icons/hi';
import { getJobById, getCompanyById } from '../../services/API';
import { CandidateContext } from '../../services/CandidateContext';
import ApplyModal from '../../components/ApplyModal';
import ResultContainer from '../../components/ResultContainer';
import ReferralSearch from '../../components/ReferralSearch';
import LoadingSpinner from '../../components/LoadingSpinner';
import AuthService from '../../services/auth';
import urlDecode from '../../utils/urlDecode';

const mockExtendedCareerData = {
  source: 'bullhorn', // ! ASK: Not in schema
  isFeatured: true, // ! ASK: Not in schema
  topApplicants: [ // ! ASK: Not in schema
    'cb4f35ed-db88-410f-beb0-a6a449135f75',
    'b5a00114-1d3d-40f3-afb9-fc542fa22af6'
  ],
  recommendedCandidates: [ // ! ASK: Not in schema
    '53dde141-ac80-4eee-af38-5497ee1c85d5',
    'cb4f35ed-db88-410f-beb0-a6a449135f75'
  ]
}

const headerRowStyles = 'flex mb-10 ';
const headerIconStyles = 'h-12 w-12 mr-3 ';
const headerRowTextStyles = 'text-xl font-bold ';
const sectionHeaderStyles = 'font-bold text-h4 text-black70% mb-12 ';
const hrStyles = 'mb-24 ';

export default function CareerPage() {
  const { role } = AuthService.getProfile();
  /* STATE */
  const { candidates } = useContext(CandidateContext); // TODO: API: Remove mock data
  const { id } = useParams();
  const [careerData, setCareerData] = useState({});
  const [recommendedCandidates, setRecommendedCandidates] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(async () => {
    const career = await getJobById(id);
    // Decode url encoded properties on career
    career.title = urlDecode(career.title);
    career.description = urlDecode(career.description);
    career.clientCorporation = '{Company Name}';

    // Get company data
    const careerOwner = career.id.slice(0, 3) + careerData.owner; // sliced career id is the needed prefix for the owner id (i.e. 'bl-' || 'gt-')
    const companyData = await getCompanyById(careerOwner);
    console.log('companyData: ', companyData); // TODO: API: Need company id along with job

    setCareerData({ ...career, ...mockExtendedCareerData });
    
    // Set recommended candidates if coordinator
    if ( role === 'coordinator' ) {
      const filteredRecommendedCandidates = candidates.filter(candidate => mockExtendedCareerData.recommendedCandidates.includes(candidate.id)); // TODO: API: Remove mock data
      setRecommendedCandidates(filteredRecommendedCandidates);
    }
  }, []);
  
  const locationString = `${careerData.address_city}, ${careerData.address_state}`;
  const salaryString = careerData.salary ? careerData.salary : 'Not Listed';
  const skillListString = careerData.skillList ? careerData.skillList : 'Not Listed';

  if ( !careerData.id ) { return <LoadingSpinner /> }
  return (
    <section className='pr-20'>
      <ApplyModal
        isOpen={modalOpen}
        setIsOpen={setModalOpen}
        jobId={'1'}
      />
      {/* Header */}
      <div className='flex items-start'>
        <CareerIcon className='w-90 h-80 object-contain mr-20' />
        <div className='grow'>
          <div className='flex items-center mb-8'>
            <h2 className='grow text-h2 font-bold'>{careerData.title}</h2>
            { renderEditOrApplyIcon(careerData, role, setModalOpen) }
          </div>
          <div className={headerRowStyles}>
            <BsBuilding
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{careerData.clientCorporation}</p>
          </div>
          <div className={headerRowStyles}>
            <MdLocationOn
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{locationString}</p>
          </div>
          <div className={headerRowStyles}>
            <HiWifi
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{careerData.onSite}</p>
          </div>
        </div>
      </div>
      { renderStatusSection(careerData, role) }
      <hr className={hrStyles} />
      {/* Job Description */}
      <h4 className={sectionHeaderStyles}>Job Description</h4>
      <p className='text-xl text-black70% mb-20'>{ careerData.description }</p>
      {/* Keywords */}
      <h4 className={sectionHeaderStyles}>Keywords</h4>
      <p className='text-xl font-bold text-black70% mb-12'>Skills:
        <span className='italic ml-2'>{ skillListString }</span>
      </p>
      <hr className={hrStyles} />
      {/* Salary */}
      <h4 className={sectionHeaderStyles}>Salary Range</h4>
      <p className='text-xl mb-28'>{ salaryString }</p>
      { renderAboutCompanySection(careerData, role) }
      { renderApplicantSection(recommendedCandidates, role) }
    </section>
  )
}

function renderStatusSection(careerData, role) {
  if (role !== 'coordinator') {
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
    <p>{careerData.description}</p>
  </>)
}

function renderApplicantSection(recommendedCandidates, role) {
  if (role !== 'coordinator') {
    return null;
  }
  return (<>
    <hr className={hrStyles} />
    {/* Recommended Candidates */}
    <h4 className={sectionHeaderStyles}>Recommended Applicants</h4>
    <ResultContainer
      type='candidate'
      results={recommendedCandidates} />
    <hr className={hrStyles} />
    {/* Refer Candidate(s) */}
    <h4 className={sectionHeaderStyles}>Recommended Applicants</h4>
    <ReferralSearch />
  </>)
}

function renderEditOrApplyIcon(careerData, role, setModalOpen) {
  const isOwner = AuthService.getProfile().id === careerData.owner;

  function openModal() {
    setModalOpen(true);
  }
  
  if (role === 'coordinator' || isOwner) {
    return (
      <Link to={`/careers/edit/${careerData.id}`}>
        <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
      </Link>
    )
  } else if (role === 'candidate') {
    return (
      <button 
        className='flex items-center justify-evenly h-20 w-45 px-3 bg-blue rounded-2xl'
        onClick={openModal}
      >
        <span className='text-white text-lg font-bold'>Apply</span>
        <RiShareBoxLine className='h-10 w-10 fill-white' />
      </button>
    )
  } else {
    return null;
  }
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