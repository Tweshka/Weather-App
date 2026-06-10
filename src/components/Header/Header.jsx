import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

const Header = ({ user }) => {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          WeatherApp
        </Link>
        <nav className={styles.nav}>
          <Link
            to="/"
            className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`}
          >
            Главная
          </Link>
          <Link
            to="/forecast"
            className={`${styles.link} ${location.pathname === '/forecast' ? styles.active : ''}`}
          >
            Прогноз
          </Link>
          {user ? (
            <Link
              to="/profile"
              className={`${styles.link} ${location.pathname === '/profile' ? styles.active : ''}`}
            >
              {user.name}
            </Link>
          ) : (
            <Link
              to="/auth"
              className={`${styles.link} ${location.pathname === '/auth' ? styles.active : ''}`}
            >
              Войти
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;