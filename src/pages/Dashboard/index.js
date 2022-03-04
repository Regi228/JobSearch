import { Routes, Route } from 'react-router-dom';
import * as ROUTES from '../../routes';
import AuthService from '../../services/auth';
import SideNav from '../../components/SideNav';
import CandidateDashboard from './CandidateDashboard';
import CompanyDashboard from './CompanyDashboard';
import CoordinatorDashboard from './CoordinatorDashboard';

function DashboardRoutes() {
  const userType = 'candidate'; // AuthService.getUserType() || AuthService.getProfile().userType;
  
  let dashboardType = null;
  if (userType === 'candidate') { dashboardType = <CandidateDashboard />}
  else if (userType === 'company') { dashboardType = <CompanyDashboard />}
  else if (userType === 'coordinator') { dashboardType = <CoordinatorDashboard />}

  return (
    <Routes>
      <Route 
        path={ROUTES.root} 
        element={dashboardType} />
      {/* TODO: Add other routes: applications, saved companies, candidates, etc. */}
    </Routes>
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
