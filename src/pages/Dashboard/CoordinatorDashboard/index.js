import { useContext } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import ResultContainer from '../../../components/ResultContainer';
import Stats from '../../../components/Stats';
import { CandidateContext } from '../../../services/CandidateContext';
import { CareerContext } from '../../../services/CareerContext';
import { CompanyContext } from '../../../services/CompanyContext';

export default function CoordinatorDashboard({ userType }) {
  const { candidates } = useContext(CandidateContext);
  const { careers } = useContext(CareerContext);
  const { companies } = useContext(CompanyContext);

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
          results={candidates}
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
          results={careers}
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
          results={companies}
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