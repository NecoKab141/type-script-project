// import { useState } from 'react'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
      
//     </>
//   )
// }

// export default App

import { Header } from "./components/Header/Header"
import { CheckBirthday } from './components/CheckBirthday/CheckBirthday'
import { GuessNumber } from './components/GuessNumber/GuessNumber'
import { RpsGame } from './components/RpsGame/RpsGame'
import { Calculator } from './components/Calculator/Calculator'
import { TimeCalculator } from './components/TimeCalculator/TimeCalculator'
import { BiggestNumber } from './components/BiggestNumber/BiggestNumber'
import { Team } from './components/Team/Team'
import { ChooseScientist } from './components/ChooseScientist/ChooseScientist'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <>
      <Header />
      <CheckBirthday />
      <GuessNumber />
      <RpsGame />
      <Calculator />
      <TimeCalculator />
      <BiggestNumber />
      <Team />
      <ChooseScientist />
      <Footer />
    </>
  )
}

export default App