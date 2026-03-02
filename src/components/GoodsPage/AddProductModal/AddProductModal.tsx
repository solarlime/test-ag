import * as Form from '@radix-ui/react-form';
import * as Label from '@radix-ui/react-label';
import { observer } from 'mobx-react-lite';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';

import styles from './AddProductModal.module.css';

import CloseIcon from '../../../assets/icons/generic/close.svg?react';
import { goodsStore } from '../../../stores/GoodsStore';
import { toastStore } from '../../../stores/ToastStore';
import { formatNumber } from '../../../utils';

interface ProductFormData {
  title: string;
  price: string;
  brand: string;
  sku: string;
}

export const AddProductModal: FC<{ onClose: () => void }> = observer(
  ({ onClose }) => {
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = useForm<ProductFormData>({
      mode: 'onChange',
    });

    const onSubmit = async (data: ProductFormData) => {
      try {
        const response = await fetch('https://dummyjson.com/products/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: data.title,
            price: parseFloat(
              data.price.includes(',')
                ? data.price.replace(',', '.')
                : data.price,
            ),
            brand: data.brand,
            sku: data.sku,
          }),
        });

        if (response.ok) {
          const result = await response.json();

          // Add product to store using the new method
          goodsStore.addProduct({
            title: result.title,
            price: formatNumber(result.price),
            brand: data.brand,
            sku: data.sku,
            category: 'Miscellaneous', // Default category
            thumbnail: '', // Default thumbnail
            rating: 0, // Default rating
          });

          toastStore.addToast('Товар успешно добавлен', 'success');

          // Use a promise-based delay to maintain isSubmitting state
          await new Promise((resolve) => setTimeout(resolve, 1000));
          onClose();
        } else {
          throw new Error('Request failed');
        }
      } catch {
        toastStore.addToast('Произошла ошибка. Попробуйте ещё раз', 'error');
      }
    };

    return (
      <div className={styles.modalOverlay} onClick={onClose}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <div className={styles.modalHeader}>
            <h2 className={styles.modalTitle}>Добавить товар</h2>
            <button
              className={styles.modalClose}
              onClick={onClose}
              disabled={isSubmitting}
            >
              <CloseIcon />
            </button>
          </div>

          <Form.Root
            className={styles.modalForm}
            onSubmit={handleSubmit(onSubmit)}
          >
            <Form.Field className={styles.formGroup} name="title">
              <div className={styles.formLabel}>
                <Label.Root htmlFor="title">Наименование</Label.Root>
              </div>
              <Form.Control asChild>
                <input
                  id="title"
                  type="text"
                  className={styles.formInput}
                  {...register('title', {
                    required: 'Наименование обязательно',
                  })}
                />
              </Form.Control>
              {errors.title && (
                <div className={styles.formError}>{errors.title.message}</div>
              )}
            </Form.Field>

            <Form.Field className={styles.formGroup} name="price">
              <div className={styles.formLabel}>
                <Label.Root htmlFor="price">Цена, ₽</Label.Root>
              </div>
              <Form.Control asChild>
                <input
                  id="price"
                  type="text"
                  inputMode="decimal"
                  placeholder="0,00"
                  className={styles.formInput}
                  {...register('price', {
                    required: 'Цена обязательна',
                    validate: (value) => {
                      if (!value.trim()) return 'Цена обязательна';

                      // Разрешаем только положительные числа максимум с 2 знаками после точки
                      const regex = /^\d+(,\d{0,2})?$/;

                      if (!regex.test(value)) {
                        return 'Введите корректную цену (например 10,99)';
                      }

                      if (parseFloat(value.replace(',', '.')) <= 0) {
                        return 'Цена должна быть больше 0';
                      }

                      return true;
                    },
                  })}
                />
              </Form.Control>
              {errors.price && (
                <div className={styles.formError}>{errors.price.message}</div>
              )}
            </Form.Field>

            <Form.Field className={styles.formGroup} name="brand">
              <div className={styles.formLabel}>
                <Label.Root htmlFor="brand">Вендор</Label.Root>
              </div>
              <Form.Control asChild>
                <input
                  id="brand"
                  type="text"
                  className={styles.formInput}
                  {...register('brand', { required: 'Вендор обязателен' })}
                />
              </Form.Control>
              {errors.brand && (
                <div className={styles.formError}>{errors.brand.message}</div>
              )}
            </Form.Field>

            <Form.Field className={styles.formGroup} name="sku">
              <div className={styles.formLabel}>
                <Label.Root htmlFor="sku">Артикул</Label.Root>
              </div>
              <Form.Control asChild>
                <input
                  id="sku"
                  type="text"
                  className={styles.formInput}
                  {...register('sku', { required: 'Артикул обязателен' })}
                />
              </Form.Control>
              {errors.sku && (
                <div className={styles.formError}>{errors.sku.message}</div>
              )}
            </Form.Field>

            <div className={styles.modalActions}>
              <Form.Submit asChild>
                <button
                  className={`${styles.modalButton} ${styles.primary}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Добавление...' : 'Добавить'}
                </button>
              </Form.Submit>
            </div>
          </Form.Root>
        </div>
      </div>
    );
  },
);
