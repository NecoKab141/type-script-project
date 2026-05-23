import { useState } from "react";
import styles from "./BiggestNumber.module.scss";

export const BiggestNumber = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState("");

  const findBiggest = () => {
    if (num1 === "" || num2 === "" || num3 === "") {
      setResult("❌ Введи всі 3 числа!");
      return;
    }

    const number1 = parseFloat(num1);
    const number2 = parseFloat(num2);
    const number3 = parseFloat(num3);

    let biggest = number1;

    if (number2 > biggest) {
      biggest = number2;
    }
    if (number3 > biggest) {
      biggest = number3;
    }

    setResult(`Найбільше число: ${biggest}`);
  };

  const clearAll = () => {
    setNum1("");
    setNum2("");
    setNum3("");
    setResult("");
  };

  return (
    <section id="eight2" className={styles.biggestNumber}>
      <div className={styles.biggestNumberContainer}>
        <h2 className={styles.biggestNumberTitle}>Введіть 3 числа</h2>

        <div className={styles.biggestNumberInputs}>
          <input
            className={styles.biggestNumberInput}
            type="number"
            placeholder="Число 1"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
          <input
            className={styles.biggestNumberInput}
            type="number"
            placeholder="Число 2"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
          <input
            className={styles.biggestNumberInput}
            type="number"
            placeholder="Число 3"
            value={num3}
            onChange={(e) => setNum3(e.target.value)}
          />
        </div>

        <div className={styles.biggestNumberButtons}>
          <button className={styles.biggestNumberFind} onClick={findBiggest}>
            🔍 Знайти найбільше
          </button>
          <button className={styles.biggestNumberClear} onClick={clearAll}>
            🗑️ Очистити
          </button>
        </div>

        <p className={styles.biggestNumberResult}>{result || "Результат"}</p>
      </div>
    </section>
  );
};
