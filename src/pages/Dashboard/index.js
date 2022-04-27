import { Routes, Route } from 'react-router-dom';
import PropTypes from 'prop-types';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';
import * as ROUTES from '../../routes';

function DashboardType({ userType }) {
  if (userType === 'candidate') { 
    return <CandidateDashboard userType={userType} />
  } else if (userType === 'company') { 
    return <CompanyDashboard userType={userType} />
  } else if (userType === 'coordinator') { 
    return <CoordinatorDashboard userType={userType} />
  }
}

DashboardType.propTypes = {
  userType: PropTypes.string.isRequired
}

function DashboardRoutes({ userType }) {  
  return (
    <Routes>
      <Route 
        path={ROUTES.root} 
        element={
          <DashboardType userType={userType} />
        } />
      {/* TODO: Add other routes: applications, saved companies, candidates, etc. */}
    </Routes>
  )
}

DashboardRoutes.propTypes = {
  userType: PropTypes.string.isRequired
}


export default function Dashboard({ userType }) {
  return (
    <main className='px-10 vw-640:px-20'>
      <DashboardRoutes userType={userType} />
    </main>
  )
}

Dashboard.propTypes = {
  userType: PropTypes.string.isRequired
}