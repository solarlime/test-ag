import { redirect } from 'react-router';

import { authStore } from '../stores/AuthStore';

// Loader for protected routes - redirects to login if not authenticated
export async function goodsLoader() {
  // Check authentication status
  authStore.checkAuthStatus();

  if (!authStore.isAuthenticated) {
    // Redirect to login if not authenticated
    return redirect('/login');
  }

  return null; // Allow access
}

// Loader for login page - redirects to goods if already authenticated
export async function loginLoader() {
  // Check authentication status
  authStore.checkAuthStatus();

  if (authStore.isAuthenticated) {
    // Redirect to goods if already authenticated
    return redirect('/goods');
  }

  return null; // Allow access to login page
}

// Loader for root page - redirects based on auth status
export async function rootLoader() {
  // Check authentication status
  authStore.checkAuthStatus();

  if (authStore.isAuthenticated) {
    // Redirect to goods if authenticated
    return redirect('/goods');
  } else {
    // Redirect to login if not authenticated
    return redirect('/login');
  }
}
