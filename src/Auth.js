import { useContext } from 'react'; // TODO: AFTER DEMO: Unnecessary
import { Routes, Route, Navigate } from 'react-router-dom';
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
import Careers from './pages/Careers';
import Companies from './pages/Companies';
import AuthService from './services/auth';
import SideNav from './components/SideNav';
import { UserContext } from './services/UserContext';
import * as ROUTES from './routes';


export default function Auth() {
  const { userData, handlePropertyChange } = useContext(UserContext);
  
  function handleTypeChange(type) {
    handlePropertyChange('type', type);
  }

  if (!AuthService.loggedIn()) {
    return <Navigate to="/landing-page" />
  }
  return (
    <main className='mt-30 px-20 xl:flex'>
      <SideNav userType={userData.type} />
      <div className='ml-24 grow min-h-280'>
        <Routes>
          <Route
            path='/'
            element={
              <Dashboard 
                userType={userData.type} 
                handleTypeChange={handleTypeChange} />
            } 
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
            path={`${ROUTES.applications}`}
            element={<Applications />} />
          <Route
            path={`${ROUTES.savedCareers}`}
            element={<SavedCareers />} />
          <Route
            path={`${ROUTES.savedCompanies}`}
            element={<SavedCompanies />} />
          <Route
            path={`${ROUTES.savedCandidates}`}
            element={<SavedCandidates />} />
          <Route
            path={`${ROUTES.activeCareers}`}
            element={<ActiveCareers />} />
          <Route
            path={`${ROUTES.candidates}`}
            element={<Candidates />} />
          <Route
            path={`${ROUTES.careers}`}
            element={<Careers />} />
          <Route
            path={`${ROUTES.companies}`}
            element={<Companies />} />
        </Routes>
      </div>
    </main>
  )
}
