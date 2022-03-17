import { useEffect, useState } from 'react';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
// TODO: import API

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
  {
    id: '04bd7f2a-2bcf-4d37-9f9b-3dbb8dd91672',
    firstName: 'Curtis',
    lastName: 'Kline',
    linkedin_url: 'https://www.linkedin.com/',
    profile_img: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/curtis_2_qs35yb.webp', // Missing from Bullhorn Schema
    occupation: 'Tech Consultant',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: true,
    isWarm: false,
  },
  {
    id: 'ec0d90fb-f73c-4d4c-9e13-d720a14440f5',
    firstName: 'Donnie',
    lastName: 'Kim',
    linkedin_url: 'https://www.linkedin.com/',
    profile_img: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/donnie_1_l00n0o.webp', // Missing from Bullhorn Schema
    occupation: 'Softwware Engineer',
    companyName: 'Aerovision',
    address_city: 'Tulsa',
    address_state: 'OK',
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: false,
    isWarm: false,
  },
  {
    id: '1ea36da6-8819-4617-8c09-5df46f1reg78',
    firstName: 'Lawrence',
    lastName: 'MacAlpine',
    linkedin_url: 'https://www.linkedin.com/',
    profile_img: 'https://res.cloudinary.com/gageeide/image/upload/v1646418205/inTulsa/team/lawrence_1_szacre.webp', // Missing from Bullhorn Schema
    occupation: 'Compliance',
    companyName: 'Apline Strategies',
    address_city: 'Tulsa',
    address_state: 'OK',
    skillSet: 'JavaScript, React, PHP, SQL',
    school: 'Oklahoma State',
    isLooking: false,
    isWarm: false,
  },
];

export default function CompanyDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  // TODO: implement API to grab initial results
  useEffect(() => {
    setCandidates(mockCandidateData);
    setFilteredCandidates(mockCandidateData);
    setLoading(false);
  }, []);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setFilteredCandidates(candidates);
    } else {
      const filteredCandidates = candidates.filter(candidate => candidate[filterType].includes(choice));
      setFilteredCandidates(filteredCandidates);
    }
  }
  
  const containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <>
      <h2 className={headerStyles + 'mb-12'}>Candidate Recommendations for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <Filters handleFilterChange={handleFilterChange} />
        {/* Search Results */}
        <div className={containerStyles}>
          <TabbedResultContainer dataObj={ { candidates: filteredCandidates } } />
        </div>
      </div>
    </>
  )
}