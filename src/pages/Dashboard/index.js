import PropTypes from 'prop-types';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';

export default function Dashboard({ userType, handleTypeChange }) {
  let containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
  
  const getDashboardType = () => {
    let dashboardType = null;
    if (userType === 'candidate') { 
      dashboardType = <CandidateDashboard 
        handleTypeChange={handleTypeChange} 
        userType={userType} 
        containerStyles={containerStyles} />
    } else if (userType === 'company') { 
      dashboardType = <CompanyDashboard 
        handleTypeChange={handleTypeChange} 
        userType={userType} 
        containerStyles={containerStyles} />
    } else if (userType === 'coordinator') { 
      dashboardType = <CoordinatorDashboard 
        handleTypeChange={handleTypeChange} 
        userType={userType} 
        containerStyles={containerStyles} />
    }
    return dashboardType
  }

  return (
    <div className='relative'> {/* TODO: AFTER DEMO: Remove div, only need routes once buttons are gone */}
      <div className='absolute -top-10'>
        <button 
          className='text-blue font-bold text-md rounded-l-2xl border-blue border-2 border-solid px-2'
          onClick={() => handleTypeChange('candidate')}
        >
          Candidate
        </button>
        <button 
          className='text-blue font-bold text-md border-blue border-2 border-solid px-2'
          onClick={() => handleTypeChange('company')}
        >
          Company
        </button>
        <button 
          className='text-blue font-bold text-md rounded-r-2xl border-blue border-2 border-solid px-2'
          onClick={() => handleTypeChange('coordinator')}
        >
          Coordinator
        </button>
      </div>
      { getDashboardType() }
    </div>
  )
}

Dashboard.propTypes = {
  userType: PropTypes.string.isRequired,
  handleTypeChange: PropTypes.func.isRequired
}
