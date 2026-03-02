import * as Checkbox from '@radix-ui/react-checkbox';
import { observer } from 'mobx-react-lite';
import type { FC } from 'react';

import styles from './GoodsPage.module.css';

import DotsThreeCircleIcon from '../../assets/icons/GoodsPage/dots-three-circle.svg?react';
import PlusBareIcon from '../../assets/icons/GoodsPage/plus-bare.svg?react';
import PlusIcon from '../../assets/icons/GoodsPage/plus.svg?react';
import RefreshIcon from '../../assets/icons/GoodsPage/refresh.svg?react';
import SearchIcon from '../../assets/icons/GoodsPage/search.svg?react';
import SortAscIcon from '../../assets/icons/GoodsPage/sort-asc.svg?react';
import SortDescIcon from '../../assets/icons/GoodsPage/sort-desc.svg?react';
import loader from '../../assets/icons/generic/loader.svg';
import { authStore } from '../../stores/AuthStore';
import { goodsStore } from '../../stores/GoodsStore';
import { toastStore } from '../../stores/ToastStore';
import { AddProductModal } from './AddProductModal/AddProductModal';
import { Pagination } from './Pagination/Pagination';

const GoodsPage: FC = observer(() => {
  const getSortIcon = (field: string) => {
    if (goodsStore.sortBy !== field) return null;
    if (goodsStore.sortOrder === 'asc') return <SortAscIcon />;
    if (goodsStore.sortOrder === 'desc') return <SortDescIcon />;
    return null;
  };

  const handleRefresh = async () => {
    await goodsStore.refreshProducts();
  };

  const handleLogout = () => {
    authStore.logout();
  };

  return (
    <div className={styles.container}>
      <div className={styles.body}>
        <nav className={styles.navbar}>
          <div className={styles.header}>
            <h1 className={styles.title}>Товары</h1>
            <div className={styles.menu}>
              <div className={styles.search}>
                <SearchIcon />
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Найти"
                  value={goodsStore.searchQuery}
                  onChange={(e) => goodsStore.setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.rest}>
              <button className={styles.logoutButton} onClick={handleLogout}>
                Выйти
              </button>
            </div>
          </div>
        </nav>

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
                  <>
                    <div className={styles.tableHeader}>
                      <div className={styles.columnHeader}>
                        <Checkbox.Root
                          className={styles.checkbox}
                          checked={
                            goodsStore.selectedProducts.size ===
                              goodsStore.filteredProducts.length &&
                            goodsStore.filteredProducts.length > 0
                          }
                          onCheckedChange={(checked) => {
                            if (checked) {
                              goodsStore.selectAll();
                            } else {
                              goodsStore.deselectAll();
                            }
                          }}
                        >
                          <Checkbox.Indicator
                            className={styles.checkboxIndicator}
                          >
                            ✓
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                        <button
                          className={styles.sortableHeader}
                          onClick={() => goodsStore.setSorting('title')}
                        >
                          <span className={styles.columnHeaderText}>
                            Наименование
                          </span>
                          {getSortIcon('title')}
                        </button>
                      </div>
                      <div className={styles.columnHeader}>
                        <button
                          className={styles.sortableHeader}
                          onClick={() => goodsStore.setSorting('brand')}
                        >
                          <span className={styles.columnHeaderText}>
                            Вендор
                          </span>
                          {getSortIcon('brand')}
                        </button>
                      </div>
                      <div className={styles.columnHeader}>
                        <button
                          className={styles.sortableHeader}
                          onClick={() => goodsStore.setSorting('sku')}
                        >
                          <span className={styles.columnHeaderText}>
                            Артикул
                          </span>
                          {getSortIcon('sku')}
                        </button>
                      </div>
                      <div className={styles.columnHeader}>
                        <button
                          className={styles.sortableHeader}
                          onClick={() => goodsStore.setSorting('rating')}
                        >
                          <span className={styles.columnHeaderText}>
                            Оценка
                          </span>
                          {getSortIcon('rating')}
                        </button>
                      </div>
                      <div className={styles.columnHeader}>
                        <button
                          className={styles.sortableHeader}
                          onClick={() => goodsStore.setSorting('price')}
                        >
                          <span className={styles.columnHeaderText}>
                            Цена, ₽
                          </span>
                          {getSortIcon('price')}
                        </button>
                      </div>
                      <div className={styles.columnHeader}>
                        <span className={styles.columnHeaderText}></span>
                      </div>
                    </div>

                    <div className={styles.tableRows}>
                      {goodsStore.filteredProducts.map((product) => (
                        <div key={product.id} className={styles.tableRow}>
                          <div className={styles.productCell}>
                            <Checkbox.Root
                              className={styles.checkbox}
                              checked={goodsStore.selectedProducts.has(
                                product.id,
                              )}
                              onCheckedChange={() =>
                                goodsStore.toggleProductSelection(product.id)
                              }
                            >
                              <Checkbox.Indicator
                                className={styles.checkboxIndicator}
                              >
                                ✓
                              </Checkbox.Indicator>
                            </Checkbox.Root>
                            {product.thumbnail !== '' ? (
                              <img
                                className={styles.productImage}
                                src={product.thumbnail}
                                alt={`The image of the ${product.title}`}
                              />
                            ) : (
                              <div className={styles.productImage}></div>
                            )}
                            <div className={styles.productInfo}>
                              <div className={styles.productName}>
                                {product.title}
                              </div>
                              <div className={styles.productCategory}>
                                {product.category
                                  .charAt(0)
                                  .toLocaleUpperCase() +
                                  product.category.slice(1)}
                              </div>
                            </div>
                          </div>

                          <div className={styles.brandCell}>
                            {product.brand}
                          </div>

                          <div className={styles.skuCell}>{product.sku}</div>

                          <div className={styles.ratingCell}>
                            {product.rating < 3 ? (
                              <span className={styles.badRating}>
                                {product.rating}
                              </span>
                            ) : (
                              product.rating
                            )}
                            /5
                          </div>

                          <div className={styles.priceCell}>
                            {product.price
                              .toString()
                              .split(',')
                              .map((part, i) => {
                                if (i === 1)
                                  return (
                                    <span
                                      key={i}
                                      className={styles.decimalPart}
                                    >{`,${part}`}</span>
                                  );
                                return <span key={i}>{part}</span>;
                              })}
                          </div>

                          <div className={styles.actionsCell}>
                            <button
                              className={styles.actionButtonPlus}
                              onClick={() => {
                                toastStore.addToast(
                                  'Действие кнопки не определено',
                                  'error',
                                );
                              }}
                            >
                              <PlusBareIcon />
                            </button>
                            <button
                              className={styles.actionButtonDots}
                              onClick={() => {
                                toastStore.addToast(
                                  'Действие кнопки не определено',
                                  'error',
                                );
                              }}
                            >
                              <DotsThreeCircleIcon />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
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
