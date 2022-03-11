import { useState } from 'react'; // TODO: AFTER DEMO: Unnecessary
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Candidate from './pages/Candidate';
import AuthService from './services/auth';
import SideNav from './components/SideNav';


export default function Auth() {
  // TODO: Get user type from AuthService
  const [userType, setUserType] = useState('candidate'); // TODO: AFTER DEMO: No state, AuthService.getUserType() || AuthService.getProfile().userType;
  
  function handleTypeChange(type) {
    setUserType(type);
  }

  if (!AuthService.loggedIn()) {
    return <Navigate to="/landing-page" />
  } else {
    return (
      <main className='mt-30 px-20 xl:flex'>
        <SideNav userType={userType} />
        <div className='ml-24'>
          <Routes>
            <Route
              path='/dashboard'
              element={
                <Dashboard 
                  userType={userType} 
                  handleTypeChange={handleTypeChange} />
              } 
            />
            <Route
              path='/candidate/:id'
              element={<Candidate />} />
          </Routes>
        </div>
      </main>
    )
  }
}
