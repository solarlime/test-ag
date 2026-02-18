import React from 'react';
import { observer } from 'mobx-react-lite';
import { authStore } from '../../stores/AuthStore';
import * as Checkbox from '@radix-ui/react-checkbox';
import styles from './AuthPage.module.css';
import Logo from '../../../public/logo.svg?react';
import UserIcon from '../../assets/icons/user.svg?react';
import LockIcon from '../../assets/icons/lock.svg?react';
import EyeOffIcon from '../../assets/icons/eye-off.svg?react';
import EyeOnIcon from '../../assets/icons/eye-on.svg?react';
import CrossIcon from '../../assets/icons/cross.svg?react';

const CheckboxIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <rect
      x="3"
      y="3"
      width="12"
      height="12"
      rx="2"
      stroke="#EDEDED"
      strokeWidth="2"
      fill="white"
    />
  </svg>
);

const CheckedCheckboxIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <rect
      x="3"
      y="3"
      width="12"
      height="12"
      rx="2"
      stroke="#242EDB"
      strokeWidth="2"
      fill="#242EDB"
    />
    <path
      d="M6 9L8 11L12 7"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AuthPage: React.FC = observer(() => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await authStore.handleLogin();
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.card}>
          <div className={styles.cardInner}>
            <div className={styles.avatar}>
              {/* Avatar placeholder - could be replaced with actual image */}
              <Logo />
            </div>

            <div className={styles.textSection}>
              <h1 className={styles.title}>Добро пожаловать!</h1>
              <p className={styles.subtitle}>Пожалуйста, авторизируйтесь</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Логин</label>
                  <div className={styles.input}>
                    <div className={styles.inputIcon}>
                      <UserIcon />
                    </div>
                    <input
                      type="text"
                      className={styles.inputField}
                      placeholder="login"
                      value={authStore.login}
                      onChange={(e) => authStore.setLogin(e.target.value)}
                    />
                    <button type="button" className={styles.inputIcon}>
                      <CrossIcon />
                    </button>
                  </div>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Пароль</label>
                  <div className={styles.input}>
                    <div className={styles.inputIcon}>
                      <LockIcon />
                    </div>
                    <input
                      type={authStore.showPassword ? 'text' : 'password'}
                      className={styles.inputField}
                      placeholder="password"
                      value={authStore.password}
                      onChange={(e) => authStore.setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className={styles.toggleButton}
                      onClick={() =>
                        authStore.setShowPassword(!authStore.showPassword)
                      }
                    >
                      {authStore.showPassword ? <EyeOnIcon /> : <EyeOffIcon />}
                    </button>
                  </div>
                </div>
              </div>

              <div className={styles.checkboxGroup}>
                <Checkbox.Root
                  className={styles.inputIcon}
                  checked={authStore.rememberMe}
                  onCheckedChange={(checked) =>
                    authStore.setRememberMe(checked as boolean)
                  }
                >
                  <Checkbox.Indicator>
                    {authStore.rememberMe ? (
                      <CheckedCheckboxIcon />
                    ) : (
                      <CheckboxIcon />
                    )}
                  </Checkbox.Indicator>
                </Checkbox.Root>
                <label className={styles.checkboxLabel}>Запомнить данные</label>
              </div>

              <div className={styles.buttonSection}>
                <button
                  type="submit"
                  className={styles.loginButton}
                  disabled={authStore.isLoading}
                >
                  <span className={styles.buttonText}>
                    {authStore.isLoading ? 'Загрузка...' : 'Войти'}
                  </span>
                </button>

                <div className={styles.divider}>
                  <div className={styles.dividerLine} />
                  <span className={styles.dividerText}>или</span>
                  <div className={styles.dividerLine} />
                </div>
              </div>
            </form>

            <span className={styles.signup}>
              Нет аккаунта?{' '}
              <a href="#" className={styles.signupLink}>
                Создать
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});
