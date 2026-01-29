import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { BirthdayList } from './pages/BirthdayList';
import { AddEditBirthday } from './pages/AddEditBirthday';
import { Statistics } from './pages/Statistics';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: Login
  },
  {
    path: '/register',
    Component: Register
  },
  {
    path: '/',
    element: <ProtectedRoute><Home /></ProtectedRoute>
  },
  {
    path: '/list',
    element: <ProtectedRoute><BirthdayList /></ProtectedRoute>
  },
  {
    path: '/add',
    element: <ProtectedRoute><AddEditBirthday /></ProtectedRoute>
  },
  {
    path: '/edit/:id',
    element: <ProtectedRoute><AddEditBirthday /></ProtectedRoute>
  },
  {
    path: '/stats',
    element: <ProtectedRoute><Statistics /></ProtectedRoute>
  },
  {
    path: '/settings',
    element: <ProtectedRoute><Settings /></ProtectedRoute>
  },
  {
    path: '*',
    Component: NotFound
  }
]);
