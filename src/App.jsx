import { useState,useRef,useEffect } from 'react'
import {nanoid} from 'nanoid'
import Die from './Die'
import Confetti from 'react-confetti-boom'

export default function App() {
  const [dice,setDice] = useState(generateNewDiceElements())
  const buttonRef= useRef(null)

  const gameWon = dice.every(d => d.isHeld && d.value === dice[0].value)
  
  useEffect(() => {
    if(gameWon)
        buttonRef.current.focus
  },[gameWon])
  
  function generateNewDiceElements(){
    return new Array(10)
    .fill(0)
    .map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid()
    }) )
  }

  function hold(id){
    setDice(oldDice => oldDice.map(dice => (
      dice.id === id ? {...dice, isHeld: !dice.isHeld} : dice
    )))
  }

  function roll(){
    if(!gameWon){
      setDice(oldDice => oldDice.map( dice =>
        dice.isHeld ? dice : {...dice ,value: Math.ceil(Math.random() * 6)}))
    }else
      setDice(generateNewDiceElements())
    
  }

 const elements = dice.map(d=> (
    <Die key={d.id} value={d.value} isHeld={d.isHeld} hold={ () => hold(d.id)} />
 ))
 
  return (
    <>
      <main>
            <div>
              {gameWon && <Confetti mode= 'fall'/>}
              <div className='sr-only' aria-live='polite'>
                {gameWon && <p>Congratulations, You Won the Game! Press New Game to start</p>}
              </div>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. 
              Click each die to freeze it at its current value between rolls.</p>
            </div>
        <div className='dice-container'>
          {elements}
        </div>

        <button ref={buttonRef}className='game-btn' onClick={roll}> {gameWon ? 'New Game' : 'Roll'} </button>
      </main>
    </>
  )
}


