import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { goodsStore } from '../../stores/GoodsStore';
import styles from './GoodsPage.module.css';
import loader from '../../assets/loader.svg';

// Icon components
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="8" stroke="#999999" strokeWidth="2" />
    <path
      d="M21 21L16.65 16.65"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const RefreshIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path
      d="M23 4V10H17"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1 20V14H7"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.51 9C4.15879 7.57131 5.18413 6.34458 6.47314 5.46671C7.76215 4.58884 9.26233 4.0988 10.8031 4.05494C12.3439 4.01108 13.8688 4.41508 15.2037 5.21793C16.5386 6.02078 17.6271 7.19009 18.3511 8.585"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.49 15C19.8412 16.4287 18.8159 17.6554 17.5269 18.5333C16.2379 19.4112 14.7377 19.9012 13.1969 19.9451C11.6561 19.9889 10.1312 19.5849 8.7963 18.7821C7.4614 17.9792 6.3729 16.8099 5.6489 15.415"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#ffffff" strokeWidth="2" />
    <path d="M12 8V16" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 12H16" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path
      d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89783 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10217 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MoreIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="1" fill="#999999" />
    <circle cx="12" cy="5" r="1" fill="#999999" />
    <circle cx="12" cy="19" r="1" fill="#999999" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path
      d="M18 6L6 18"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M6 6L18 18"
      stroke="#999999"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const SortAscIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M12 19V5" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 12L12 5L19 12" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SortDescIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M12 5V19" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 12L12 19L19 12" stroke="#999999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SortNoneIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M8 6H16" stroke="#999999" strokeWidth="2" strokeLinecap="round"/>
    <path d="M6 12H18" stroke="#999999" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 18H16" stroke="#999999" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const AddProductModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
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
                setFormData({ ...formData, rating: parseFloat(e.target.value) })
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
};

export const CaretLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M15 18L9 12L15 6"
      stroke="#B2B3B9"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CaretRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 18L15 12L9 6"
      stroke="#B2B3B9"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Pagination = () => {
  const { currentPage, totalPages, startIndex, endIndex, totalItems } =
    goodsStore;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(1, currentPage - 2);
      const end = Math.min(totalPages, start + maxVisible - 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  return (
    <div className={styles.paginationWrapper}>
      <div className={styles.pagination}>
        <div className={styles.paginationInfo}>
          Показано {startIndex}-{endIndex} из {totalItems}
        </div>

        <div className={styles.paginationControls}>
          <button
            className={styles.paginationButton}
            onClick={() => goodsStore.prevPage()}
            disabled={currentPage === 1}
          >
            <CaretLeftIcon />
          </button>

          <div className={styles.paginationNumbers}>
            {getPageNumbers().map((page) => (
              <button
                key={page}
                className={`${styles.paginationNumber} ${page === currentPage ? styles.active : ''}`}
                onClick={() => goodsStore.setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            className={styles.paginationButton}
            onClick={() => goodsStore.nextPage()}
            disabled={currentPage === totalPages}
          >
            <CaretRightIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

const GoodsPage: React.FC = observer(() => {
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
                          <img
                            className={styles.productImage}
                            src={product.thumbnail}
                          />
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
                                    className={styles.decimalPart}
                                  >{`,${part}`}</span>
                                );
                              return part;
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
