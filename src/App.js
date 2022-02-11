import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <nav>I am a navbar</nav>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        
      </Routes>
    </div>
  );
}

export default App;
