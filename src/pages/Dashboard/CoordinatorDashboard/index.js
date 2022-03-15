import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import ResultContainer from '../../../components/ResultContainer';
import Stats from '../../../components/Stats';

const mockCandidateData = [
  {
    id: 'cb4f35ed-db88-410f-beb0-a6a449135f75',
    firstName: 'Zach',
    lastName: 'Alvstadasdasfsakjhdfbajsvfakjshdvaskjdhvasjkdhva',
    linkedin_url: 'https://www.linkedin.com/',
    profile_img: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/zach_3_t1naqe.webp', // Missing from Bullhorn Schema
    occupation: 'Software Engineer',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: true,
    isWarm: true,
  },
  {
    id: 'b5a00114-1d3d-40f3-afb9-fc542fa22af6',
    firstName: 'Lee',
    lastName: 'Easton',
    linkedin_url: 'https://www.linkedin.com/',
    profile_img: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/lee_5_swk4qj.webp', // Missing from Bullhorn Schema
    occupation: 'Owner / President',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: false,
    isWarm: true,
  },
  {
    id: '53dde141-ac80-4eee-af38-5497ee1c85d5',
    firstName: 'Rachel',
    lastName: 'McAlpin',
    linkedin_url: 'https://www.linkedin.com/',
    profile_img: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/rachel_2_fekvfg.webp', // Missing from Bullhorn Schema
    occupation: 'Project Manager',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma',
    isLooking: false,
    isWarm: false,
  },
];

const mockJobsData = [
  {
    id: '1ea36da6-8819-4617-8c09-5df46f1reg78',
    title: 'Database Administrator',
    company: 'Kum N Go',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/kumgo_2_eqbzbl.webp',
    salaryRange: '$80k-$90k',
    location: 'Remote',
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: '2cb874e2-0510-405e-9491-183d2e0e26d7',
    title: 'Copywriter',
    company: 'GitWit',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/gitwit_2_vwj7ap.webp',
    salaryRange: '$80k-$90k',
    location: 'Tulsa, OK',
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: 'aa5a95d0-9222-45a2-aec1-0a8772e97a92',
    title: 'Lead Instructor',
    company: 'Holberton',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/holberton_clipped_rev_1_2_oefmoi.webp',
    salaryRange: '$80k-$90k',
    location: 'Remote',
    listingAge: '1 month',
    specialty: 'Sales & Biz Dev'
  },
];

const mockCompaniesData = [
  {
    id: '3b7bf6bc-16de-4014-92d6-d1cbee1bc4d5',
    title: 'Kum N Go',
    company: 'Kum N Go',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/kumgo_2_eqbzbl.webp',
    location: 'Tulsa, OK',
    jobs_count: 12,
    linkedin_url: 'https://www.linkedin.com/company/kum-&-go/',
    specialty: 'Technology'
  },
  {
    id: 'a5fa075b-90c3-4dad-97ef-87d6c2cc0922',
    title: 'GitWit',
    company: 'GitWit',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/gitwit_2_vwj7ap.webp',
    location: 'Tulsa, OK',
    jobs_count: 10,
    linkedin_url: 'https://www.linkedin.com/company/gitwit/',
    specialty: 'Technology'
  },
  {
    id: '36534b9b-c225-4a59-9286-8d4203d582db',
    title: 'Holberton',
    company: 'Holberton',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/holberton_clipped_rev_1_2_oefmoi.webp',
    location: 'Tulsa, OK',
    jobs_count: 8,
    linkedin_url: 'https://www.linkedin.com/company/holberton-school-tulsa/',
    specialty: 'Technology'
  },
];

export default function CoordinatorDashboard({ userType }) {
  const containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';
  const linkStyles = 'font-spaceGrotesk font-bold text-md text-blue';

  return (
    <>
      <Stats 
        headerStyles={headerStyles} 
        userType={userType}
      />
      <div className={containerStyles}>
        <ResultContainer 
          header='Recent Candidates'
          results={mockCandidateData}
          type='candidate'/>
        <Link 
          to='#' 
          className={linkStyles}
        >
          {'View All >'}
        </Link>
      </div>
      <div className={containerStyles}>
        <ResultContainer 
          header='Recent Careers'
          results={mockJobsData}
          type='job'/>
        <Link 
          to='#' 
          className={linkStyles}
        >
          {'View All >'}
        </Link>
      </div>
      <div className={containerStyles}>
        <ResultContainer 
          header='Recent Companies'
          results={mockCompaniesData}
          type='company'/>
        <Link 
          to='#' 
          className={linkStyles}
        >
          {'View All >'}
        </Link>
      </div>
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}