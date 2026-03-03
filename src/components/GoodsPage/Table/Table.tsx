import * as Checkbox from '@radix-ui/react-checkbox';
import { observer } from 'mobx-react-lite';
import type { FC } from 'react';

import styles from './Table.module.css';

import DotsThreeCircleIcon from '../../../assets/icons/GoodsPage/dots-three-circle.svg?react';
import PlusBareIcon from '../../../assets/icons/GoodsPage/plus-bare.svg?react';
import SortAscIcon from '../../../assets/icons/GoodsPage/sort-asc.svg?react';
import SortDescIcon from '../../../assets/icons/GoodsPage/sort-desc.svg?react';
import { type Product, goodsStore } from '../../../stores/GoodsStore';
import { toastStore } from '../../../stores/ToastStore';

const getSortIcon = (field: string) => {
  if (goodsStore.sortBy !== field) return null;
  if (goodsStore.sortOrder === 'asc') return <SortAscIcon />;
  if (goodsStore.sortOrder === 'desc') return <SortDescIcon />;
  return null;
};

const TableHeader: FC = observer(() => {
  return (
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
          <Checkbox.Indicator className={styles.checkboxIndicator}>
            ✓
          </Checkbox.Indicator>
        </Checkbox.Root>
        <button
          className={styles.sortableHeader}
          onClick={() => goodsStore.setSorting('title')}
        >
          <span className={styles.columnHeaderText}>Наименование</span>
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
  );
});

const TableRow: FC<{ product: Product }> = observer(({ product }) => {
  return (
    <div className={styles.tableRow}>
      <div className={styles.productCell}>
        <Checkbox.Root
          className={styles.checkbox}
          checked={goodsStore.selectedProducts.has(product.id)}
          onCheckedChange={() => goodsStore.toggleProductSelection(product.id)}
        >
          <Checkbox.Indicator className={styles.checkboxIndicator}>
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
          <div className={styles.productName}>{product.title}</div>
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
          <span className={styles.badRating}>{product.rating}</span>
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
                <span key={i} className={styles.decimalPart}>{`,${part}`}</span>
              );
            return <span key={i}>{part}</span>;
          })}
      </div>

      <div className={styles.actionsCell}>
        <button
          className={styles.actionButtonPlus}
          onClick={() => {
            toastStore.addToast('Действие кнопки не определено', 'error');
          }}
        >
          <PlusBareIcon />
        </button>
        <button
          className={styles.actionButtonDots}
          onClick={() => {
            toastStore.addToast('Действие кнопки не определено', 'error');
          }}
        >
          <DotsThreeCircleIcon />
        </button>
      </div>
    </div>
  );
});

const TableComponent = {
  Header: TableHeader,
  Row: TableRow,
};

const Table: FC = observer(() => {
  return (
    <>
      <TableComponent.Header />
      <div className={styles.tableRows}>
        {goodsStore.filteredProducts.map((product) => (
          <TableComponent.Row key={product.id} product={product} />
        ))}
      </div>
    </>
  );
});

export { Table };
