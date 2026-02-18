import { makeAutoObservable } from 'mobx';

export class AuthStore {
  login = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  isLoading = false;

  constructor() {
    makeAutoObservable(this);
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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Login attempt:', {
        login: this.login,
        password: this.password,
        rememberMe: this.rememberMe,
      });
    } finally {
      this.isLoading = false;
    }
  }
}

export const authStore = new AuthStore();
