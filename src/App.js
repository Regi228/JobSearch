import { Routes, Route, Navigate } from 'react-router-dom';
import * as ROUTES from './routes';
import Auth from './Auth';
import {
  LandingPage,
  SignUp,
  Login
} from './pages';
import { NavBar, Footer } from './components';

function App() {
  return (
    <div className="App">
      <NavBar />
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
          path={ROUTES.root + '*'}
          element={<Auth />} />
        <Route
          path="*"
          element={<Navigate to={ROUTES.landingPage} />}
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
