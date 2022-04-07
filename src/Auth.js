import { Routes, Route, Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import Dashboard from './pages/Dashboard';
import Candidate from './pages/Candidate';
import Career from './pages/Career';
import Company from './pages/Company';
import Applications from './pages/Applications';
import SavedCareers from './pages/SavedCareers';
import SavedCompanies from './pages/SavedCompanies';
import SavedCandidates from './pages/SavedCandidates';
import ActiveCareers from './pages/ActiveCareers';
import Candidates from './pages/Candidates';
import AuthService from './services/auth';
import * as ROUTES from './routes';


export default function Auth({ userRole }) {
  if (!AuthService.loggedIn()) {
    return <Navigate to="/landing-page" />
  }

  return (<div className='xl:ml-24 grow min-h-280'>
    <Routes>
      <Route
        path='/'
        element={<Dashboard userType={userRole} />} 
      />
      <Route
        path={`${ROUTES.candidates}/:id`}
        element={<Candidate />} />
      <Route
        path={`${ROUTES.careers}/:id`}
        element={<Career />} />
      <Route
        path={`${ROUTES.companies}/:id`}
        element={<Company />} />
      <Route
        path={ROUTES.applications}
        element={<Applications />} />
      <Route
        path={ROUTES.savedCareers}
        element={<SavedCareers />} />
      <Route
        path={ROUTES.savedCompanies}
        element={<SavedCompanies />} />
      <Route
        path={ROUTES.savedCandidates}
        element={<SavedCandidates />} />
      <Route
        path={ROUTES.activeCareers}
        element={<ActiveCareers />} />
      <Route
        path={ROUTES.candidates}
        element={<Candidates />} />
    </Routes>
  </div>   
  )
}

Auth.propTypes = {
  userRole: PropTypes.string.isRequired
}