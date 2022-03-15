import { Routes, Route } from 'react-router-dom';
import * as ROUTES from './routes';
import {
  LandingPage,
  SignUp,
  Login,
  Dashboard
} from './pages';
import { NavBar, Footer } from './components';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Routes>
        <Route
          path={ROUTES.root}
          element={<LandingPage />} />
        <Route
          path={ROUTES.signup}
          element={<SignUp />} />
        <Route
          path={ROUTES.login}
          element={<Login />} />
        <Route
          path={ROUTES.dashboard + '/*'} // Need /* for nested routes to work correctly
          element={<Dashboard />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
