import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { goodsStore } from '../../stores/GoodsStore';
import styles from './GoodsPage.module.css';
import CloseIcon from '../../assets/icons/GoodsPage/close.svg?react';

export const AddProductModal: React.FC<{ onClose: () => void }> = observer(
  ({ onClose }) => {
    const [formData, setFormData] = useState({
      title: '',
      category: '',
      brand: '',
      sku: '',
      rating: 0,
      price: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      goodsStore.addProduct({
        title: formData.title,
        category: formData.category,
        brand: formData.brand,
        sku: formData.sku,
        rating: formData.rating,
        price: formData.price,
        thumbnail: '',
      });
    };

    return (
      <div className={styles.modalOverlay} onClick={onClose}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <div className={styles.modalHeader}>
            <h2 className={styles.modalTitle}>Добавить товар</h2>
            <button className={styles.modalClose} onClick={onClose}>
              <CloseIcon />
            </button>
          </div>

          <form className={styles.modalForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Наименование товара</label>
              <input
                type="text"
                className={styles.formInput}
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Категория</label>
              <input
                type="text"
                className={styles.formInput}
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Вендор</label>
              <input
                type="text"
                className={styles.formInput}
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Артикул</label>
              <input
                type="text"
                className={styles.formInput}
                value={formData.sku}
                onChange={(e) =>
                  setFormData({ ...formData, sku: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Оценка</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                className={styles.formInput}
                value={formData.rating}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    rating: parseFloat(e.target.value),
                  })
                }
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Цена</label>
              <input
                type="number"
                step="0.01"
                className={styles.formInput}
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.modalActions}>
              <button
                type="button"
                className={`${styles.modalButton} ${styles.secondary}`}
                onClick={onClose}
              >
                Отмена
              </button>
              <button
                type="submit"
                className={`${styles.modalButton} ${styles.primary}`}
              >
                Добавить
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  },
);
