import { useState } from "react";
import styles from "./TimeCalculator.module.scss";

export const TimeCalculator = () => {
  const [seconds, setSeconds] = useState("");
  const [totalSeconds, setTotalSeconds] = useState(0);

  const addSeconds = () => {
    const sec = parseFloat(seconds);

    if (seconds === "") {
      alert("❌ Введіть секунди!");
      return;
    }

    setTotalSeconds(totalSeconds + sec);
    setSeconds("");
  };

  const resetTimer = () => {
    setTotalSeconds(0);
    setSeconds("");
  };

  const formatTime = (totalSec: number) => {
    if (totalSec === 0) {
      return "0 дн. 00:00:00";
    }

    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const secs = Math.floor(totalSec % 60);

    return `${days} дн. ${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section id="five2" className={styles.timeCalculator}>
      <div className={styles.timeCalculatorContainer}>
        <h2 className={styles.timeCalculatorTitle}>Калькулятор часу</h2>

        <div className={styles.timeCalculatorContent}>
          <div className={styles.timeCalculatorInputGroup}>
            <input
              className={styles.timeCalculatorInput}
              type="number"
              placeholder="Введіть секунди"
              value={seconds}
              onChange={(e) => setSeconds(e.target.value)}
            />
            <button className={styles.timeCalculatorAdd} onClick={addSeconds}>
              ➕ Додати
            </button>
          </div>

          <button className={styles.timeCalculatorReset} onClick={resetTimer}>
            🔄 Скинути
          </button>

          <div className={styles.timeCalculatorTime}>
            <p>Загальний час:</p>
            <p className={styles.timeCalculatorDisplay}>
              {formatTime(totalSeconds)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
