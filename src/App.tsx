import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { observer } from 'mobx-react-lite';
import { AuthPage } from './components/AuthPage/AuthPage';
import { GoodsPage } from './components/GoodsPage/GoodsPage';
import { ToastProvider } from './components/Toast/Toast';
import { toastStore } from './stores';

const App = observer(() => {
  return (
    <ToastProvider toasts={toastStore.toasts}>
      <Router>
        <Routes>
          <Route path="/" element={<AuthPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/goods" element={<GoodsPage />} />
        </Routes>
      </Router>
    </ToastProvider>
  );
});

export default App;
