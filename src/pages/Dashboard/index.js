import { useState } from 'react'; // TODO: AFTER DEMO: Unnecessary
import { Routes, Route } from 'react-router-dom';
import * as ROUTES from '../../routes';
import PropTypes from 'prop-types';
import SideNav from '../../components/SideNav';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';

function DashboardType({ userType, handleTypeChange }) {
  if (userType === 'candidate') { 
    return <CandidateDashboard 
      handleTypeChange={handleTypeChange} 
      userType={userType} />
  } else if (userType === 'company') { 
    return <CompanyDashboard 
      handleTypeChange={handleTypeChange} 
      userType={userType} />
  } else if (userType === 'coordinator') { 
    return <CoordinatorDashboard 
      handleTypeChange={handleTypeChange} 
      userType={userType} />
  }
}

DashboardType.propTypes = {
  userType: PropTypes.string.isRequired,
  handleTypeChange: PropTypes.func.isRequired
}

function DashboardRoutes({ userType, handleTypeChange }) {  
  return (
    <div className='relative w-full'> {/* TODO: AFTER DEMO: Remove div, only need routes once buttons are gone */}
      <div className='absolute -top-10 flex'>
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
      <Routes>
        <Route 
          path={ROUTES.root} 
          element={
            <DashboardType
              userType={userType}
              handleTypeChange={handleTypeChange} />
          } />
        {/* TODO: Add other routes: applications, saved companies, candidates, etc. */}
      </Routes>
    </div>
  )
}

DashboardRoutes.propTypes = {
  userType: PropTypes.string.isRequired,
  handleTypeChange: PropTypes.func.isRequired
}


export default function Dashboard() {
  // TODO: Get user type from AuthService
  const [userType, setUserType] = useState('candidate'); // TODO: AFTER DEMO: No state, AuthService.getUserType() || AuthService.getProfile().userType;
  
  function handleTypeChange(type) {
    setUserType(type);
  }

  return (
    <main className='mt-30 px-20 xl:flex'>
      <SideNav userType={userType} />
      <div className='flex justify-center xl:ml-24 w-full'>
        <DashboardRoutes
          userType={userType}
          handleTypeChange={handleTypeChange} />
      </div>
    </main>
  )
}
