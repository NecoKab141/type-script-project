import { useState } from "react";
import styles from "./CheckBirthday.module.scss";

export const CheckBirthday = () => {
  const [year, setYear] = useState("");
  const [result, setResult] = useState("");

  const isLeapYear = (year: number): boolean => {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  };

  const handleCheck = () => {
    const yearNumber = parseInt(year);

    if (!year) {
      setResult("❌ Введіть рік народження!");
      return;
    }

    if (yearNumber < 1900 || yearNumber > 2026) {
      setResult("❌ Введіть рік від 1900 до 2026");
      return;
    }

    if (isLeapYear(yearNumber)) {
      setResult(`✅ ${yearNumber} рік - ВИСОКОСНИЙ!`);
    } else {
      setResult(`❌ ${yearNumber} рік - НЕ ВИСОКОСНИЙ!`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCheck();
    }
  };

  return (
    <div id="one2" className={styles.checkBirthday}>
      <div className={styles.checkBirthdayContainer}>
        <h1 className={styles.checkBirthdayTitle}>
          Популярні інтерактивні ігри
        </h1>
      </div>

      <div className={styles.checkBirthdayContent}>
        <h2 className={styles.checkBirthdaySubtitle}>
          Перевір в який рік ти народився
        </h2>
        <div className={styles.checkBirthdayBox}>
          <div className={styles.checkBirthdayForm}>
            <input
              className={styles.checkBirthdayInput}
              type="text"
              placeholder="Введіть рік народження"
              id="yearId"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button
              className={styles.checkBirthdayButton}
              id="checkButton"
              type="button"
              onClick={handleCheck}
            >
              🔍
            </button>
            <p id="result" className={styles.checkBirthdayResult}>
              {result}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
