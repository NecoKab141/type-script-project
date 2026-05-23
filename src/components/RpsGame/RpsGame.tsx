import { useState } from 'react'
import styles from './RpsGame.module.scss'

export const RpsGame = () => {
    const [userScore, setUserScore] = useState(0)
    const [computerScore, setComputerScore] = useState(0)
    const [result, setResult] = useState('')

    const playGame = (userChoice: string) => {
        const choices = ['камінь', 'ножиці', 'папір']
        const computerChoice = choices[Math.floor(Math.random() * 3)]
        
        if (userChoice === computerChoice) {
            setResult(`Нічия! Обидва вибрали ${userChoice}`)
        } 
        else if (
            (userChoice === 'камінь' && computerChoice === 'ножиці') ||
            (userChoice === 'ножиці' && computerChoice === 'папір') ||
            (userChoice === 'папір' && computerChoice === 'камінь')
        ) {
            setResult(`Ви виграли! ${userChoice} перемагає ${computerChoice}`)
            setUserScore(userScore + 1)
        } 
        else {
            setResult(`Комп'ютер виграв! ${computerChoice} перемагає ${userChoice}`)
            setComputerScore(computerScore + 1)
        }
    }

    const resetGame = () => {
        setUserScore(0)
        setComputerScore(0)
        setResult('')
    }

    return (
        <section id="three2" className={styles.rpsGame}>
            <div className={styles.rpsGameContainer}>
                <h2 className={styles.rpsGameTitle}>Камінь - ножиці - папір</h2>
                
                <div className={styles.rpsGameButtons}>
                    <button onClick={() => playGame('камінь')} className={styles.rpsGameBtn}>
                        🪨 Камінь
                    </button>
                    <button onClick={() => playGame('ножиці')} className={styles.rpsGameBtn}>
                        ✂️ Ножиці
                    </button>
                    <button onClick={() => playGame('папір')} className={styles.rpsGameBtn}>
                        📄 Папір
                    </button>
                </div>

                <p className={styles.rpsGameResult}>{result || 'Натисни на кнопку, щоб почати гру'}</p>

                <div className={styles.rpsGameScore}>
                    <p>🏆 Рахунок:</p>
                    <p>Ви: {userScore}  |  Комп'ютер: {computerScore}</p>
                </div>

                <button onClick={resetGame} className={styles.rpsGameReset}>
                    🔄 Скинути
                </button>
            </div>
        </section>
    )
}