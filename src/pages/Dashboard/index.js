import { useState } from 'react'; // TODO: AFTER DEMO: Unnecessary
import { Routes, Route } from 'react-router-dom';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';
import SideNav from '../../components/SideNav';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';

function DashboardRoutes() {
  const [userType, setUserType] = useState('candidate'); // TODO: AFTER DEMO: No state, AuthService.getUserType() || AuthService.getProfile().userType;
  
  function handleTypeChange(type) {
    setUserType(type);
  }

  let dashboardType = null;
  if (userType === 'candidate') { dashboardType = <CandidateDashboard handleTypeChange={handleTypeChange} />}
  else if (userType === 'company') { dashboardType = <CompanyDashboard handleTypeChange={handleTypeChange} />}
  else if (userType === 'coordinator') { dashboardType = <CoordinatorDashboard handleTypeChange={handleTypeChange} />}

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

export default function Dashboard() {

  AuthService.protectedRoute();
  return (
    <main className='mt-30 px-20 flex'>
      <SideNav />
      <div className='ml-24'>
        <DashboardRoutes />
      </div>
    </main>
  )
}
