import { Routes, Route, Navigate } from 'react-router-dom';
import * as ROUTES from './routes';
import Auth from './Auth';
import {
  LandingPage,
  SignUp,
  Login,
  Careers,
  Companies
} from './pages';
import Career from './pages/Career';
import Company from './pages/Company';
import { NavBar, Footer, SideNav } from './components';
import AuthService from './services/auth';

function App() {
  let userRole = AuthService.getUserRole();

  return (
    <div className="App">
      <NavBar />
      <main className='mt-30 px-10 xl:px-20 xl:flex'>
        <SideNav userType={userRole} />
        <div className='xl:ml-24 grow min-h-280'>
          <Routes>
            <Route
              path={ROUTES.signup}
              element={<SignUp />} />
            <Route
              path={ROUTES.login}
              element={<Login />} />
            <Route
              path={ROUTES.landingPage}
              element={<LandingPage />} />
            <Route
              path={ROUTES.careers}
              element={<Careers />} />
            <Route
              path={ROUTES.companies}
              element={<Companies />} />
            <Route
              path={`${ROUTES.careers}/:id`}
              element={<Career />} />
            <Route
              path={`${ROUTES.companies}/:id`}
              element={<Company />} />
            <Route
              path={ROUTES.root + '*'}
              element={<Auth userRole={userRole} />} />
            <Route
              path="*"
              element={<Navigate to={ROUTES.landingPage} />}
            />
          </Routes>
        </div>  
      </main>
      <Footer />
    </div>
  );
}

export default App;
