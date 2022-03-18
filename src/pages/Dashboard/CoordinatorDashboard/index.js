import { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import Stats from '../../../components/Stats';
import { JobContext } from '../../../services/JobContext';
import { CompanyContext } from '../../../services/CompanyContext';
import { CandidateContext } from '../../../services/CandidateContext';

export default function CoordinatorDashboard({ userType }) {
  const { jobs } = useContext(JobContext);
  const { companies } = useContext(CompanyContext);
  const { candidates } = useContext(CandidateContext);
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    candidates: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: API: Get data from API
    setTimeout(() => {
      setDataObj({
        jobs: jobs,
        companies: companies,
        candidates: candidates,
      });
      setIsLoading(false);
    }, 500);
  }, []);

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if ( isLoading ) { return <div>Loading...</div> }
  return (
    <>
      <Stats 
        headerStyles={headerStyles} 
        userType={userType}
      />
      <div className={containerStyles}>
        <TabbedResultContainer dataObj={dataObj} />
      </div>
    </>
  )
}

CoordinatorDashboard.propTypes = {
  userType: PropTypes.string.isRequired
}