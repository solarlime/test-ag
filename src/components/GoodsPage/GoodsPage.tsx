import type { FC } from 'react';
import { observer } from 'mobx-react-lite';
import { goodsStore } from '../../stores/GoodsStore';
import styles from './GoodsPage.module.css';
import loader from '../../assets/icons/generic/loader.svg';
import SearchIcon from '../../assets/icons/GoodsPage/search.svg?react';
import RefreshIcon from '../../assets/icons/GoodsPage/refresh.svg?react';
import PlusIcon from '../../assets/icons/GoodsPage/plus.svg?react';
import EditIcon from '../../assets/icons/GoodsPage/edit.svg?react';
import MoreIcon from '../../assets/icons/GoodsPage/more.svg?react';
import SortAscIcon from '../../assets/icons/GoodsPage/sort-asc.svg?react';
import SortDescIcon from '../../assets/icons/GoodsPage/sort-desc.svg?react';
import { AddProductModal } from './AddProductModal';
import { Pagination } from './Pagination';

const GoodsPage: FC = observer(() => {
  const getSortIcon = (field: string) => {
    if (goodsStore.sortBy !== field) return null;
    if (goodsStore.sortOrder === 'asc') return <SortAscIcon />;
    if (goodsStore.sortOrder === 'desc') return <SortDescIcon />;
    return null;
  };

  const handleSelectAll = () => {
    if (
      goodsStore.selectedProducts.size === goodsStore.filteredProducts.length
    ) {
      goodsStore.deselectAll();
    } else {
      goodsStore.selectAll();
    }
  };

  const handleRefresh = async () => {
    await goodsStore.refreshProducts();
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
              {/* Something can be placed there */}
            </div>
          </div>
        </nav>

        <div className={styles.content}>
          <main className={styles.main}>
            <section className={styles.allProducts}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Все позиции</h2>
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
              </div>

              <div className={styles.table}>
                <div className={styles.tableHeader}>
                  <div className={styles.columnHeader}>
                    <div
                      className={`${styles.checkbox} ${goodsStore.selectedProducts.size === goodsStore.filteredProducts.length && goodsStore.filteredProducts.length > 0 ? styles.checked : ''}`}
                      onClick={handleSelectAll}
                    />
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
                      <span className={styles.columnHeaderText}>Вендор</span>
                      {getSortIcon('brand')}
                    </button>
                  </div>
                  <div className={styles.columnHeader}>
                    <button
                      className={styles.sortableHeader}
                      onClick={() => goodsStore.setSorting('sku')}
                    >
                      <span className={styles.columnHeaderText}>Артикул</span>
                      {getSortIcon('sku')}
                    </button>
                  </div>
                  <div className={styles.columnHeader}>
                    <button
                      className={styles.sortableHeader}
                      onClick={() => goodsStore.setSorting('rating')}
                    >
                      <span className={styles.columnHeaderText}>Оценка</span>
                      {getSortIcon('rating')}
                    </button>
                  </div>
                  <div className={styles.columnHeader}>
                    <button
                      className={styles.sortableHeader}
                      onClick={() => goodsStore.setSorting('price')}
                    >
                      <span className={styles.columnHeaderText}>Цена, ₽</span>
                      {getSortIcon('price')}
                    </button>
                  </div>
                  <div className={styles.columnHeader}>
                    <span className={styles.columnHeaderText}></span>
                  </div>
                </div>

                {goodsStore.isLoading && (
                  <div className={styles.tableLoader}>
                    <img src={loader} />
                  </div>
                )}

                {!goodsStore.isLoading && (
                  <div className={styles.tableRows}>
                    {goodsStore.filteredProducts.map((product) => (
                      <div key={product.id} className={styles.tableRow}>
                        <div className={styles.productCell}>
                          <div
                            className={`${styles.checkbox} ${goodsStore.selectedProducts.has(product.id) ? styles.checked : ''}`}
                            onClick={() =>
                              goodsStore.toggleProductSelection(product.id)
                            }
                          />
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
                              {product.category.charAt(0).toLocaleUpperCase() +
                                product.category.slice(1)}
                            </div>
                          </div>
                        </div>

                        <div className={styles.brandCell}>{product.brand}</div>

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
                          <button className={styles.actionButton}>
                            <EditIcon />
                          </button>
                          <button className={styles.actionButton}>
                            <MoreIcon />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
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
