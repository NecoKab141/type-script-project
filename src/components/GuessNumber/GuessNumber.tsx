import { useState, useEffect } from "react";
import styles from "./GuessNumber.module.scss";

export const GuessNumber = () => {
  const [randomNumber, setRandomNumber] = useState<number>(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);

  const generateNewNumber = () => {
    return Math.floor(Math.random() * 100) + 1;
  };

  const startNewGame = () => {
    const newNumber = generateNewNumber();
    setRandomNumber(newNumber);
    setGuess("");
    setMessage("Гра розпочата! Вгадай число від 1 до 100");
    setAttempts(0);
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();

    const guessNumber = parseInt(guess);

    if (!guess) {
      setMessage("❌ Введіть число!");
      return;
    }


    if (guessNumber < 1 || guessNumber > 100) {
      setMessage("❌ Число має бути від 1 до 100!");
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNumber === randomNumber) {
      setMessage(
        `🎉 ВІТАЮ! Ти вгадав число ${randomNumber} за ${newAttempts} спроб! 🎉`,
      );

      setRandomNumber(generateNewNumber());
      setAttempts(0);
    } else {
      setMessage(`❌ Не вгадав! Спробуй ще раз. (Спроба ${newAttempts})`);
    }

    setGuess("");
  };

  useEffect(() => {
    startNewGame();
  }, []);

  return (
    <div id="two2" className={styles.guessNumber}>
      <h3 className={styles.guessNumberTitle}>Вгадай число, яке загадав комп’ютер</h3>
      <div className={styles.guessNumberContent}>
        <form className={styles.guessNumberForm} onSubmit={handleGuess}>
          <input
            className={styles.guessNumberInput}
            type="number"
            placeholder="Введіть число"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
          />
          <button className={styles.guessNumberButton} type="submit">
            🔍 Перевірити
          </button>
        </form>

        <p className={styles.guessNumberMessage}>{message}</p>

        <div className={styles.guessNumberInfo}>
          <p>
            Поточна спроба:{" "}
            <span className={styles.guessNumberAttempts}>{attempts}</span>
          </p>
        </div>

        <button className={styles.guessNumberNewGame} onClick={startNewGame}>
          🎮 Нова гра
        </button>
      </div>
      <div className={styles.guessNumberLine}></div>
    </div>
  );
};
