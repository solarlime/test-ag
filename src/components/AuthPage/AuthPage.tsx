import type { FC, FormEvent } from 'react';
import { observer } from 'mobx-react-lite';
import { authStore } from '../../stores/AuthStore';
import { toastStore } from '../../stores';
import * as Checkbox from '@radix-ui/react-checkbox';
import styles from './AuthPage.module.css';
import Logo from '../../assets/icons/AuthPage/logo.svg?react';
import UserIcon from '../../assets/icons/AuthPage/user.svg?react';
import LockIcon from '../../assets/icons/AuthPage/lock.svg?react';
import EyeOffIcon from '../../assets/icons/AuthPage/eye-off.svg?react';
import EyeOnIcon from '../../assets/icons/AuthPage/eye-on.svg?react';
import CrossIcon from '../../assets/icons/AuthPage/cross.svg?react';

export const AuthPage: FC = observer(() => {
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await authStore.handleLogin();
  };

  const handleSignupClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toastStore.addToast(
      'Данный функционал на данный момент не поддерживается. Используйте данные, которые предоставляет DummyJSON',
      'error',
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.card}>
          <div className={styles.cardInnerWrapper}>
            <div className={styles.cardInner}>
              <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>
                  <Logo />
                </div>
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
                        {authStore.showPassword ? (
                          <EyeOnIcon />
                        ) : (
                          <EyeOffIcon />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className={styles.checkboxGroup}>
                  <Checkbox.Root
                    checked={authStore.rememberMe}
                    onCheckedChange={(checked) =>
                      authStore.setRememberMe(checked as boolean)
                    }
                    className={styles.checkboxRoot}
                  >
                    <Checkbox.Indicator className={styles.checkboxIndicator}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M4.5 9L7.5 12L13.5 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  <label className={styles.checkboxLabel}>
                    Запомнить данные
                  </label>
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
                <a
                  href="#"
                  className={styles.signupLink}
                  onClick={handleSignupClick}
                >
                  Создать
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
