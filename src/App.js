import { Routes, Route } from 'react-router-dom';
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
          path="/"
          element={<LandingPage />} />
        <Route
          path="/signup"
          element={<SignUp />} />
        <Route
          path="/login"
          element={<Login />} />
        <Route
          path="/dashboard"
          element={<Dashboard />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
