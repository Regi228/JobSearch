import { Routes, Route } from 'react-router-dom';
import PropTypes from 'prop-types';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';

export default function Dashboard() {
  let userType = AuthService.getUserRole();
  return (
    <main>
      <DashboardRoutes userType={userType} />
    </main>
  )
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