import * as Checkbox from '@radix-ui/react-checkbox';
import * as Form from '@radix-ui/react-form';
import * as Label from '@radix-ui/react-label';
import { observer } from 'mobx-react-lite';
import type { FC, MouseEvent } from 'react';
import { useForm } from 'react-hook-form';

import styles from './AuthPage.module.css';

import CrossIcon from '../../assets/icons/AuthPage/cross.svg?react';
import EyeOffIcon from '../../assets/icons/AuthPage/eye-off.svg?react';
import EyeOnIcon from '../../assets/icons/AuthPage/eye-on.svg?react';
import LockIcon from '../../assets/icons/AuthPage/lock.svg?react';
import Logo from '../../assets/icons/AuthPage/logo.svg?react';
import UserIcon from '../../assets/icons/AuthPage/user.svg?react';
import { authStore } from '../../stores/AuthStore';
import { toastStore } from '../../stores/ToastStore';

interface LoginFormData {
  login: string;
  password: string;
  rememberMe: boolean;
}

export const AuthPage: FC = observer(() => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
    watch,
  } = useForm<LoginFormData>({
    defaultValues: {
      login: authStore.login,
      password: authStore.password,
      rememberMe: authStore.rememberMe,
    },
  });

  const rememberMe = watch('rememberMe');
  const loginValue = watch('login');

  const onSubmit = async (data: LoginFormData) => {
    // Update store with form data
    authStore.setLogin(data.login);
    authStore.setPassword(data.password);
    authStore.setRememberMe(data.rememberMe);

    // Handle login
    await authStore.handleLogin();
  };

  const handleSignupClick = (e: MouseEvent) => {
    e.preventDefault();
    toastStore.addToast(
      'Данный функционал на данный момент не поддерживается. Используйте данные, которые предоставляет DummyJSON',
      'error',
    );
  };

  const handleClearLogin = () => {
    setValue('login', '');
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

              <Form.Root
                className={styles.form}
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className={styles.formGroup}>
                  <Form.Field name="login">
                    <div className={styles.fieldGroup}>
                      <Label.Root className={styles.label} htmlFor="login">
                        Логин
                      </Label.Root>
                      <div className={styles.input}>
                        <div className={styles.inputIcon}>
                          <UserIcon />
                        </div>
                        <Form.Control asChild>
                          <input
                            id="login"
                            type="text"
                            className={styles.inputField}
                            placeholder="login"
                            {...register('login', {
                              validate: (value) => {
                                if (!value.trim()) {
                                  toastStore.addToast(
                                    'Логин обязателен для заполнения',
                                    'error',
                                  );
                                  return false;
                                }
                                return true;
                              },
                            })}
                          />
                        </Form.Control>
                        {loginValue && (
                          <button
                            type="button"
                            className={styles.inputIcon}
                            onClick={handleClearLogin}
                          >
                            <CrossIcon />
                          </button>
                        )}
                      </div>
                    </div>
                  </Form.Field>

                  <Form.Field name="password">
                    <div className={styles.fieldGroup}>
                      <Label.Root className={styles.label} htmlFor="password">
                        Пароль
                      </Label.Root>
                      <div className={styles.input}>
                        <div className={styles.inputIcon}>
                          <LockIcon />
                        </div>
                        <Form.Control asChild>
                          <input
                            id="password"
                            type={authStore.showPassword ? 'text' : 'password'}
                            className={styles.inputField}
                            placeholder="password"
                            {...register('password', {
                              validate: (value) => {
                                if (!value.trim()) {
                                  toastStore.addToast(
                                    'Пароль обязателен для заполнения',
                                    'error',
                                  );
                                  return false;
                                }
                                return true;
                              },
                            })}
                          />
                        </Form.Control>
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
                  </Form.Field>
                </div>

                <Form.Field name="rememberMe" className={styles.checkboxGroup}>
                  <div className={styles.checkboxGroup}>
                    <Checkbox.Root
                      checked={rememberMe}
                      onCheckedChange={(checked) =>
                        setValue('rememberMe', checked as boolean)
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
                    <Label.Root className={styles.checkboxLabel}>
                      Запомнить данные
                    </Label.Root>
                  </div>
                </Form.Field>

                <div className={styles.buttonSection}>
                  <Form.Submit asChild>
                    <button
                      className={styles.loginButton}
                      disabled={isSubmitting || authStore.isLoading}
                    >
                      <span className={styles.buttonText}>
                        {isSubmitting || authStore.isLoading
                          ? 'Загрузка...'
                          : 'Войти'}
                      </span>
                    </button>
                  </Form.Submit>

                  <div className={styles.divider}>
                    <div className={styles.dividerLine} />
                    <span className={styles.dividerText}>или</span>
                    <div className={styles.dividerLine} />
                  </div>
                </div>
              </Form.Root>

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
