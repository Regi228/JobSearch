import { useState, useEffect, useContext } from 'react';
import { useParams,Link } from 'react-router-dom';
import bullhornIcon from '../../assets/images/bullhorn.webp'
import inTulsaIcon from '../../assets/images/inTulsa-logo.webp'
import { FiEdit } from 'react-icons/fi';
import { BsBuilding, BsCheckLg } from 'react-icons/bs';
import { MdLocationOn } from 'react-icons/md';
import { HiWifi } from 'react-icons/hi';
import { CareerContext } from '../../services/CareerContext';
import { CandidateContext } from '../../services/CandidateContext';
import ResultContainer from '../../components/ResultContainer';
import ReferralSearch from '../../components/ReferralSearch';
import History from '../../components/History';
import AuthService from '../../services/auth';

const dateArr = [];
for (let i = 0; i < 3; i++) {
  const date = new Date();
  if (i === 1) { date.setHours(date.getHours() - 2); }
  else if (i === 2) { date.setDate(date.getDate() - 1); }
  else { date.setMonth(date.getMonth() - i); }
  dateArr.push(date);
}

const mockExtendedCareerData = {
  isActive: true, // ! ASK: Not in schema
  source: 'bullhorn', // ! ASK: Not in schema
  isFeatured: true, // ! ASK: Not in schema
  description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  skillList: 'JavaScript, React, PHP, SQL',
  salaryMin: '$100,000', // ? Will salary from backend be a range or single number?
  salaryMax: '$200,000', // ? Will salary from backend be a range or single number?
  topApplicants: [ // ! ASK: Not in schema
    'cb4f35ed-db88-410f-beb0-a6a449135f75',
    'b5a00114-1d3d-40f3-afb9-fc542fa22af6'
  ],
  recommendedCandidates: [ // ! ASK: Not in schema
    '53dde141-ac80-4eee-af38-5497ee1c85d5',
    'cb4f35ed-db88-410f-beb0-a6a449135f75'
  ],
  history: [ // ! ASK: Not in schema
    {
      id: '1b5f24c6-4a99-409b-8f05-06353e5d9ce6',
      createdAt: dateArr[0].toISOString(),
      message: 'Updated salary range'
    },
    {
      id: '16425702-cee1-4d4f-b683-65db137d11a0',
      createdAt: dateArr[1].toISOString(),
      message: 'Updated job summary'
    },
    {
      id: '0c47ee1e-6695-49f1-87fe-94ff4e9a0cdc',
      createdAt: dateArr[2].toISOString(),
      message: 'Job added by Kum N Go'
    }
  ]
}

function renderEditIcon(id) {
  const isProfileOwner = AuthService.getProfile().id === id;
  const isCoordinator = AuthService.getProfile().role === 'coordinator';
  if ( !isProfileOwner && !isCoordinator ) {
    return null;
  }
  return (
    <Link to={`/careers/edit/${id}`}>
      <FiEdit className='h-20 w-20 ml-4 stroke-blue' />
    </Link>
  )
}

function renderActiveIcon(isActive) {
  if (!isActive) {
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

export default function CareerPage() {
  const { careers } = useContext(CareerContext); // TODO: API: Remove mock data
  const { candidates } = useContext(CandidateContext); // TODO: API: Remove mock data
  const { id } = useParams();
  const [careerData, setCareerData] = useState({});
  const [topApplicants, setTopApplicants] = useState([]);
  const [recommendedCandidates, setRecommendedCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const career = careers.find(career => career.id === id); // TODO: API: Remove mock data
    setCareerData({ ...career, ...mockExtendedCareerData });
    const filteredTopApplicants = candidates.filter(candidate => mockExtendedCareerData.topApplicants.includes(candidate.id)); // TODO: API: Remove mock data
    setTopApplicants(filteredTopApplicants);
    const filteredRecommendedCandidates = candidates.filter(candidate => mockExtendedCareerData.recommendedCandidates.includes(candidate.id)); // TODO: API: Remove mock data
    setRecommendedCandidates(filteredRecommendedCandidates);
    setLoading(false);
  }, []);
  
  const locationString = `${careerData.location_city}, ${careerData.location_state}`;
  const onSiteString = careerData.onSite ? 'On-site' : 'Remote';
  const salaryString = `${careerData.salaryMin} - ${careerData.salaryMax}`;

  const headerRowStyles = 'flex mb-10 ';
  const headerIconStyles = 'h-12 w-12 mr-3 ';
  const headerRowTextStyles = 'text-xl font-bold ';
  const sectionHeaderStyles = 'font-bold text-h4 text-black70% mb-12 ';
  const hrStyles = 'mb-24 ';

  if (loading) { return <div>Loading...</div> } // TODO: Loading spinner
  return (
    <>
      {/* Header */}
      <div className='flex items-start'>
        <img
          className='w-90 object-contain mr-20'
          src={careerData.logo} 
          alt='Company logo' />
        <div className='grow'>
          <div className='flex items-center mb-8'>
            <h2 className='grow text-h2 font-bold'>{careerData.title}</h2>
            { renderEditIcon(id) }
          </div>
          <div className={headerRowStyles}>
            <BsBuilding
              className={headerIconStyles}
            />
            <p className={headerRowTextStyles}>{careerData.company}</p>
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
            <p className={headerRowTextStyles}>{onSiteString}</p>
          </div>
        </div>
      </div>
      {/* Status */}
      <div>
        <h4 className={sectionHeaderStyles}>Status</h4>
        <div className='flex mb-16'>
          { renderActiveIcon(careerData.isActive) }
          { renderBullhornIcon(careerData.source) }
          { renderFeaturedIcon(careerData.isFeatured) }
        </div>
      </div>
      <hr className={hrStyles} />
      {/* Job Description */}
      <h4 className={sectionHeaderStyles}>Job Description</h4>
      <p className='text-xl text-black70% mb-20'>{ careerData.description }</p>
      {/* Keywords */}
      <h4 className={sectionHeaderStyles}>Keywords</h4>
      <p className='text-xl font-bold text-black70% mb-12'>Skills:
        <span className='italic ml-2'>{ careerData.skillList }</span>
      </p>
      <hr className={hrStyles} />
      {/* Salary */}
      <h4 className={sectionHeaderStyles}>Salary Range</h4>
      <p className='text-xl mb-28'>{ salaryString }</p>
      <hr className={hrStyles} />
      {/* Top Applicants */}
      <h4 className={sectionHeaderStyles}>Top Applicants</h4>
      <ResultContainer
        type='candidate'
        results={topApplicants} />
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
      <hr className={hrStyles + 'mt-10'} />
      {/* History */}
      <History 
        historyArr={careerData.history}
        id={id}
        headerStyles={sectionHeaderStyles}
      />
    </>
  )
}