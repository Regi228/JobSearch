import Stats from '../../../components/Stats';
import { useEffect, useState, useContext } from 'react';
import { TailSpin as LoadingSpinner } from 'react-loader-spinner';
import Filters from '../../../components/Filters';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import { CareerContext } from '../../../services/CareerContext';
import { CompanyContext } from '../../../services/CompanyContext';
// TODO: import API

export default function CandidateDashboard() {
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: []
  });
  const { careers } = useContext(CareerContext);
  const { companies } = useContext(CompanyContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: API: Get data from API
    setTimeout(() => { // TODO: API: Remove when API is implemented
      setDataObj({
        jobs: careers,
        companies: companies
      });
      setLoading(false);
    }, 250);
  }, []);

  // TODO: Only works with one filter at a time, refactor to filter by all active filters at once
  function handleFilterChange(filterType, choice) {
    filterType = filterType.replace(' ', '');
    filterType = filterType.charAt(0).toLowerCase() + filterType.slice(1);
    if ( choice === 'Any' ) {
      setDataObj({...dataObj, jobs: careers});
    } else {
      const filteredJobs = careers.filter(job => job[filterType].includes(choice));
      setDataObj({...dataObj, jobs: filteredJobs});
    }
  }
  
  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if (loading) {
    return <div className='flex justify-center items-center w-full h-full'>
      <LoadingSpinner
        height="100"
        width="100"
        color='#216BB2'
        ariaLabel='loading'
      />
    </div>
  }
  return (
    <>
      <Stats headerStyles={headerStyles} />
      <h2 className={headerStyles + 'mb-12'}>Recommended for you</h2>
      <div className={containerStyles}>
        {/* Filters */}
        <Filters handleFilterChange={handleFilterChange} />
        {/* Search Results */}
        <TabbedResultContainer 
          key={dataObj.jobs} // Required to re-render child component, child won't re-render if only props change but will if key changes
          dataObj={dataObj} />
      </div>
    </>
  )
}
