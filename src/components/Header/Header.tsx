import styles from "./Header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <div className={styles.header__wrapper}>
          <div className={styles.header__logo}>
            <a href="#" className={styles.header__logolink}></a>
            <nav className={styles.header__nav}>
              <ul className={styles.header__list}>
                <li className={styles.header__item}>
                  <a className={styles.header__link} href="">
                    Інтерактив
                  </a>
                  <div className={styles.header__dropdown}></div>
                </li>
                <li className={styles.header__item}>
                  <a className={styles.header__link} href="">
                    Наша команда
                  </a>
                </li>
                <li className={styles.header__item}>
                  <a className={styles.header__link} href="">
                    Контакти
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className={styles.header__actions}>
            <button className={styles.header__menubtn}>
              <div className={styles.header__menuicon}></div>
            </button>
            <p className={styles.header__user}>Вітаємо, User!</p>
            <button className={styles.header__loginbtn}>🔑</button>
          </div>
        </div>
      </div>
    </header>
  );
};
