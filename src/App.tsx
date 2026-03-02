import { observer } from 'mobx-react-lite';
import { RouterProvider, createBrowserRouter } from 'react-router';

import './App.css';

import { AuthPage } from './components/AuthPage/AuthPage';
import { GoodsPage } from './components/GoodsPage/GoodsPage';
import { ToastProvider } from './components/Toast/Toast';
import { goodsLoader, loginLoader, rootLoader } from './loaders/loaders';
import { toastStore } from './stores/ToastStore';

const router = createBrowserRouter([
  {
    path: '/',
    loader: rootLoader,
  },
  {
    path: '/login',
    loader: loginLoader,
    element: <AuthPage />,
  },
  {
    path: '/goods',
    loader: goodsLoader,
    element: <GoodsPage />,
  },
  {
    path: '/*',
    loader: rootLoader,
  },
]);

const App = observer(() => {
  return (
    <ToastProvider toasts={toastStore.toasts}>
      <RouterProvider router={router} />
    </ToastProvider>
  );
});

export default App;
