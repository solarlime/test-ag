import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthPage } from './components/AuthPage/AuthPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
      </Routes>
    </Router>
  );
}

export default App;
