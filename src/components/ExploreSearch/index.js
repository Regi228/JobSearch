import { useEffect, useState } from 'react';
import SearchBar from '../SearchBar';
import Filters from '../Filters';
import ResultCard from '../ResultCard';
import { BsChevronDown } from 'react-icons/bs';
// TODO: Add "View Job" button if logged in
import AuthService from '../../services/auth';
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

const mockJobsData = [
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
  {
    id: '2cb874e2-0510-405e-9491-183d2e0e26d7',
    title: 'UI / UX Designer',
    company: 'OSU',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/osu-logo_clipped_rev_1_3_kkpczy.webp',
    salaryRange: '$80k-$90k',
    location: 'Tulsa, OK',
    listingAge: '1 month',
    specialty: 'Technology'
  },
  {
    id: 'aa5a95d0-9222-45a2-aec1-0a8772e97a92',
    title: 'Outside Sales Executive',
    company: 'Paycom',
    logo: 'https://res.cloudinary.com/gageeide/image/upload/v1644949352/inTulsa/paycom_3_luhlrq.webp',
    salaryRange: '$80k-$90k',
    location: 'Remote',
    listingAge: '1 month',
    specialty: 'Sales & Biz Dev'
  },
];

// Styles
const resultsHeaderStyles = 'font-bold w-full text-xl mb-8 ';
const resultsContainerStyles = 'flex flex-col items-center justify-center w-full py-5 ';

export default function ExploreSearch() {
  const [companies, setCompanies] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const loggedIn = AuthService.loggedIn();

  // TODO: implement API to grab initial results
  useEffect(() => {
    setCompanies(mockCompaniesData);
    setJobs(mockJobsData);
    setFilteredJobs(mockJobsData);
    setLoading(false);
  }, []);

  function handleSearchChange(searchTerm) {
    const filteredJobs = jobs.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredJobs(filteredJobs);
  }

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setFilteredJobs(jobs);
    } else {
      const filteredJobs = jobs.filter(job => job[filterType].includes(choice));
      setFilteredJobs(filteredJobs);
    }
  }
  
  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <div className='flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-340 mx-auto -mt-16 relative'>
      <SearchBar handleSearchChange={handleSearchChange} />
      {/* Filters */}
      <div className='flex flex-col md:flex-row justify-between items-center w-full mt-30 mb-10'>
        <div  className='flex justify-between w-full items-center pr-6 md:pr-0'>
          <h5 className='font-bold text-xl mb-8'>Filters:</h5>
          <BsChevronDown className='md:hidden' />
        </div>
        <Filters handleFilterChange={handleFilterChange} />
      </div>
      {/* Search Results */}
      <h5 className={resultsHeaderStyles}>Jobs</h5>
      <div
        id="search-results"
        className={resultsContainerStyles}>
        {filteredJobs.map(job => 
          <ResultCard
            key={job.id}
            type="job"
            data={job} 
          />
        )}
      </div>
      <h5 className={resultsHeaderStyles}>Companies</h5>
      <div
        id="search-results"
        className={resultsContainerStyles}>
        {companies.map(company => 
          <ResultCard
            key={company.id}
            type="company"
            data={company} 
            loggedIn={loggedIn}
          />
        )}
      </div>
    </div>
  )
}
