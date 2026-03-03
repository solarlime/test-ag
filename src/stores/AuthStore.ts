import { makeAutoObservable, runInAction } from 'mobx';

import { goodsStore } from './GoodsStore';
import { toastStore } from './ToastStore';

export class AuthStore {
  login = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  isLoading = false;
  isAuthenticated = false;
  token = '';

  constructor() {
    makeAutoObservable(this);
    this.checkAuthStatus();
  }

  setLogin(value: string) {
    this.login = value;
  }

  setPassword(value: string) {
    this.password = value;
  }

  setRememberMe(value: boolean) {
    this.rememberMe = value;
  }

  setShowPassword(value: boolean) {
    this.showPassword = value;
  }

  async handleLogin() {
    this.isLoading = true;
    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: this.login,
          password: this.password,
          expiresInMins: 30, // 30 minutes
        }),
      });

      if (response.ok) {
        const data = await response.json();

        runInAction(() => {
          this.isAuthenticated = true;
          // Try different possible token field names
          this.token = data.token || data.accessToken || data.authToken || '';

          // Only proceed if we got a valid token
          if (!this.token) {
            throw new Error('No token received from API');
          }

          // Store token based on remember me checkbox
          if (this.rememberMe) {
            // localStorage persists after browser close
            localStorage.setItem('authToken', this.token);
          } else {
            // sessionStorage clears when tab is closed
            sessionStorage.setItem('authToken', this.token);
          }
        });

        // Check if there's a pending exchange rate error notification
        if (goodsStore.pendingExchangeRateError) {
          goodsStore.showExchangeRateErrorNotification();
        }

        // Redirect to goods page
        window.location.href = '/goods';
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.info(errorData?.message);
        const errorMessage = 'Неверные данные для входа';

        // Show API error as toast
        toastStore.addToast(errorMessage, 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      // Show network error as toast
      toastStore.addToast(
        'Произошла ошибка при входе. Попробуйте еще раз.',
        'error',
      );
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  checkAuthStatus() {
    // First check localStorage (persistent sessions)
    let token = localStorage.getItem('authToken');

    // If not found, check sessionStorage (temporary sessions)
    if (!token) {
      token = sessionStorage.getItem('authToken');
    }

    if (token) {
      this.isAuthenticated = true;
      this.token = token;
    }
  }

  logout() {
    runInAction(() => {
      this.isAuthenticated = false;
      this.token = '';
      this.login = '';
      this.password = '';
      this.rememberMe = false;
    });

    // Clear both storage types
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');

    // Clear sorting state when logging out
    goodsStore.clearSortingFromStorage();

    // Redirect to login page
    window.location.href = '/login';
  }
}

export const authStore = new AuthStore();
