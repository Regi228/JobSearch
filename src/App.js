import { Routes, Route } from 'react-router-dom';
import {
  HomePage,
  SignUp,
  Login,
  Dashboard
} from './pages';

function App() {
  return (
    <div className="App">
      <nav>I am a navbar</nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
