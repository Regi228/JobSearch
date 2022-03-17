import Stats from '../../../components/Stats';
import { useEffect, useState } from 'react';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
// TODO: import API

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
  {
    id: '1ea36da6-8819-4617-8c09-5df46f1e4d07',
    title: 'Data Scientist',
    company: 'Hobby Lobby',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/hobbylobby_2_mqj2jl.webp',
    salaryRange: '$80k-$90k',
    location: 'Remote',
    listingAge: '1 month',
    specialty: 'Technology'
  },
];

export default function CandidateDashboard() {
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: []
  });
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // TODO: API: implement API to grab initial results
  useEffect(() => {
    // TODO: API: Get data from API
    setTimeout(() => {
      setAllJobs(mockJobsData);
      setDataObj({
        jobs: mockJobsData,
        companies: mockCompaniesData
      });
      setLoading(false);
    }, 1000);
  }, []);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setDataObj({...dataObj, jobs: allJobs});
    } else {
      const filteredJobs = allJobs.filter(job => job[filterType].includes(choice));
      setDataObj({...dataObj, jobs: filteredJobs});
    }
  }
  
  const containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={headerStyles + 'mb-12'}>Recommended for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <Filters handleFilterChange={handleFilterChange} />
        {/* Search Results */}
        <div className={containerStyles}>
          <TabbedResultContainer dataObj={dataObj} />
        </div>
      </div>
    </>
  )
}
