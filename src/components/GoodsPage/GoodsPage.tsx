import { observer } from 'mobx-react-lite';
import type { FC } from 'react';

import styles from './GoodsPage.module.css';

import PlusIcon from '../../assets/icons/GoodsPage/plus.svg?react';
import RefreshIcon from '../../assets/icons/GoodsPage/refresh.svg?react';
import loader from '../../assets/icons/generic/loader.svg';
import { goodsStore } from '../../stores/GoodsStore';
import { AddProductModal } from './AddProductModal/AddProductModal';
import { Navbar } from './Navbar/Navbar.tsx';
import { Pagination } from './Pagination/Pagination';
import { Table } from './Table/Table.tsx';

const GoodsPage: FC = observer(() => {
  const handleRefresh = async () => {
    await goodsStore.refreshProducts();
  };

  return (
    <div className={styles.container}>
      <div className={styles.body}>
        <Navbar />

        <div className={styles.content}>
          <main className={styles.main}>
            <section className={styles.allProducts}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Все позиции</h2>
                {!goodsStore.searchQuery && (
                  <div className={styles.actions}>
                    <button
                      className={styles.refreshButton}
                      onClick={handleRefresh}
                      disabled={goodsStore.isLoading}
                    >
                      <RefreshIcon />
                    </button>
                    <button
                      className={styles.addButton}
                      onClick={() => goodsStore.toggleAddModal()}
                    >
                      <PlusIcon />
                      <span className={styles.addButtonText}>Добавить</span>
                    </button>
                  </div>
                )}
              </div>

              <div className={styles.table}>
                {goodsStore.isLoading && (
                  <div className={styles.tableLoader}>
                    <img src={loader} alt="Please, wait" />
                  </div>
                )}

                {!goodsStore.isLoading && goodsStore.products.length === 0 && (
                  <div className={styles.tableLoader}>Ничего не найдено</div>
                )}

                {!goodsStore.isLoading && goodsStore.products.length > 0 && (
                  <Table />
                )}
              </div>
            </section>

            <Pagination />
          </main>
        </div>
      </div>

      {goodsStore.showAddModal && (
        <AddProductModal onClose={() => goodsStore.toggleAddModal()} />
      )}
    </div>
  );
});

export { GoodsPage };
