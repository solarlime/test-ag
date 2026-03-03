import { observer } from 'mobx-react-lite';
import type { FC } from 'react';

import styles from './Navbar.module.css';

import SearchIcon from '../../../assets/icons/GoodsPage/search.svg?react';
import { authStore } from '../../../stores/AuthStore';
import { goodsStore } from '../../../stores/GoodsStore';

const Navbar: FC = observer(() => {
  const handleLogout = () => {
    authStore.logout();
  };

  return (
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
  );
});

export { Navbar };
