import { useState } from 'react'
import styles from './Calculator.module.scss'

export const Calculator = () => {
    const [num1, setNum1] = useState('')
    const [num2, setNum2] = useState('')
    const [result, setResult] = useState('')

    const calculate = (action: string) => {
        const number1 = parseFloat(num1)
        const number2 = parseFloat(num2)

        if (num1 === '' || num2 === '') {
            setResult('❌ Введи обидва числа!')
            return
        }

        if (isNaN(number1) || isNaN(number2)) {
            setResult('❌ Введи коректні числа!')
            return
        }

        let res = 0

        switch(action) {
            case '+':
                res = number1 + number2
                setResult(`${number1} + ${number2} = ${res}`)
                break
            case '-':
                res = number1 - number2
                setResult(`${number1} - ${number2} = ${res}`)
                break
            case '*':
                res = number1 * number2
                setResult(`${number1} × ${number2} = ${res}`)
                break
            case '/':
                if (number2 === 0) {
                    setResult('❌ На нуль ділити не можна!')
                    return
                }
                res = number1 / number2
                setResult(`${number1} ÷ ${number2} = ${res}`)
                break
            default:
                setResult('❌ Помилка!')
        }
    }

    const clearAll = () => {
        setNum1('')
        setNum2('')
        setResult('')
    }

    return (
        <section id="four2" className={styles.calculator}>
            <div className={styles.calculatorContainer}>
                <h2 className={styles.calculatorTitle}>Калькулятор</h2>
                
                <div className={styles.calculatorForm}>
                    <input
                        className={styles.calculatorInput}
                        type="number"
                        placeholder="Перше число"
                        value={num1}
                        onChange={(e) => setNum1(e.target.value)}
                    />
                    
                    <div className={styles.calculatorActions}>
                        <button onClick={() => calculate('+')} className={styles.calculatorBtn}>+</button>
                        <button onClick={() => calculate('-')} className={styles.calculatorBtn}>-</button>
                        <button onClick={() => calculate('*')} className={styles.calculatorBtn}>×</button>
                        <button onClick={() => calculate('/')} className={styles.calculatorBtn}>÷</button>
                    </div>
                    
                    <input
                        className={styles.calculatorInput}
                        type="number"
                        placeholder="Друге число"
                        value={num2}
                        onChange={(e) => setNum2(e.target.value)}
                    />
                    
                    <button onClick={clearAll} className={styles.calculatorClear}>
                        🗑️ Очистити
                    </button>
                    
                    <p className={styles.calculatorResult}>{result || 'Результат'}</p>
                </div>
            </div>
        </section>
    )
}