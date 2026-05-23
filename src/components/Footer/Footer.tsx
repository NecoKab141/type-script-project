import styles from "./Footer.module.scss";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerWrapper}>
          <ul className={styles.footerList}>
            <li className={styles.footerItem}>
              <a className={styles.footerLink} href="">
                Тел: +38 (123) 456 78 90
              </a>
            </li>
            <li className={styles.footerItem}>
              <a className={styles.footerLink} href="">
                E-Mail: codingmagic@gmail.com
              </a>
            </li>
            <li className={styles.footerItem}>
              <a className={styles.footerLink} href="">
                Facebook: CodingMagic
              </a>
            </li>
            <li className={styles.footerItem}>
              <a className={styles.footerLink} href="">
                Twitter: CodingMagic
              </a>
            </li>
            <li className={styles.footerItem}>
              <a className={styles.footerLink} href="">
                Instagram: CodingMagic
              </a>
            </li>
          </ul>
          <form className={styles.footerForm} action="">
            <input
              className={styles.footerInput}
              type="email"
              placeholder="Ваша ел. адреса..."
              required
            />
            <button
              className={styles.footerButton}
              type="submit"
              data-thanks-open
            >
              Підписатись
            </button>
            <p className={styles.footerInfo}>
              *Підписавшись, Ви зможете отримувати інформацію про новинки на
              сайті
            </p>
          </form>
        </div>
      </div>
    </footer>
  );
};
