import { observer } from 'mobx-react-lite';

import styles from './Pagination.module.css';

import CaretLeftIcon from '../../../assets/icons/GoodsPage/caret-left.svg?react';
import CaretRightIcon from '../../../assets/icons/GoodsPage/caret-right.svg?react';
import { goodsStore } from '../../../stores/GoodsStore';

export const Pagination = observer(() => {
  const { currentPage, totalPages, startIndex, endIndex, displayTotalItems } =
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
          Показано{' '}
          <span>
            {startIndex}-{endIndex}
          </span>{' '}
          из <span>{displayTotalItems}</span>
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
});
