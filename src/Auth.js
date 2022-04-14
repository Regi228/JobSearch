import { Routes, Route, Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  ActiveCareers,
  AddCandidate,
  AddUser,
  Applications,
  Candidate,
  Candidates,
  Dashboard,
  SavedCareers,
  SavedCompanies,
  SavedCandidates
} from './pages';
import AuthService from './services/auth';
import * as ROUTES from './routes';


export default function Auth({ userRole }) {
  if (!AuthService.loggedIn()) {
    return <Navigate to="/landing-page" />
  }

  return ( 
    <div className='px-20'>
      <Routes>
        <Route
          path='/'
          element={<Dashboard userType={userRole} />} 
        />
        <Route
          path={`${ROUTES.candidates}/:id`}
          element={<Candidate />} />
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
        <Route
          path={ROUTES.addCandidate}
          element={<AddCandidate />} />
        <Route
          path={ROUTES.addUser}
          element={<AddUser />} />
      </Routes>
    </div>
  )
}

Auth.propTypes = {
  userRole: PropTypes.string.isRequired
}