import styles from './Header.module.css';

const Header = () => {

  const location = window.location;

  return (
    <header>
      <menu className={styles.menu}>
        <a className={`${styles.menuItem} ${location.pathname === '/' ? styles.menuItemActive : ''}`} href="/">Home</a>
        <a className={`${styles.menuItem} ${location.pathname === '/about' ? styles.menuItemActive : ''}`} href="/about">About</a>
        <a className={`${styles.menuItem} ${location.pathname === '/contact' ? styles.menuItemActive : ''}`} href="/contact">Contact</a>
      </menu>
      <h1>My Application Header</h1>
    </header>
  );
}

export default Header;