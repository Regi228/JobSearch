import { useState } from 'react'; // TODO: AFTER DEMO: Unnecessary
import { Routes, Route } from 'react-router-dom';
import * as ROUTES from '../../routes';
import PropTypes from 'prop-types';
import AuthService from '../../services/auth';
import SideNav from '../../components/SideNav';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';

function DashboardRoutes({ userType, handleTypeChange }) {
  let dashboardType = null;
  let containerStyles = 'flex flex-col items-center w-135 xs:w-160 sm:w-220 md:w-280 lg:w-300 xl:w-320 2xl:w-340 relative';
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
      <Routes>
        <Route 
          path={ROUTES.root} 
          element={dashboardType} />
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

  AuthService.protectedRoute();
  return (
    <main className='mt-30 px-20 xl:flex'>
      <SideNav userType={userType} />
      <div className='ml-24'>
        <DashboardRoutes
          userType={userType}
          handleTypeChange={handleTypeChange} />
      </div>
    </main>
  )
}
