import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthPage } from './components/AuthPage/AuthPage';
import { GoodsPage } from './components/GoodsPage/GoodsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/goods" element={<GoodsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
