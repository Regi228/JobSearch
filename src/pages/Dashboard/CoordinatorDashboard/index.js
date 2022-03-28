import { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import LoadingSpinner from '../../../components/LoadingSpinner';
import TabbedResultContainer from '../../../components/TabbedResultContainer';
import Stats from '../../../components/Stats';
import { CandidateContext } from '../../../services/CandidateContext';
import { CareerContext } from '../../../services/CareerContext';
import { CompanyContext } from '../../../services/CompanyContext';

export default function CoordinatorDashboard({ userType }) {
  const { candidates } = useContext(CandidateContext);
  const { careers } = useContext(CareerContext);
  const { companies } = useContext(CompanyContext);
  const [dataObj, setDataObj] = useState({
    jobs: [],
    companies: [],
    candidates: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: API: Get data from API
    setTimeout(() => { // TODO: API: Remove when API is implemented
      setDataObj({
        jobs: careers,
        companies: companies,
        candidates: candidates,
      });
      setIsLoading(false);
    }, 250);
  }, []);

  const containerStyles = 'flex flex-col items-center w-full max-w-400 relative';
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';

  if ( isLoading ) { 
    return <LoadingSpinner /> 
  }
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