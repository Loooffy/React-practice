import { useState } from 'react'
import './App.css'

function App() {
  const [expressionStr, setExpressionStr] = useState<string[]>(["0"])
  const [isResult, setIsResult] = useState<boolean>(true)

  const isValidExpression = (expression: string[]): boolean => {
    const segments = expression.join('').split(/[\+\-\*\/]/)
    for (const seg of segments) {
      if (seg.split('.').length > 2) return false
      if (/^0[0-9]/.test(seg)) return false
    }
    return true
  }


  const handleNumberClick = (numberBtnStr: string) => {
    if (isResult) {
      setExpressionStr([numberBtnStr])
      setIsResult(false)
    } else if (expressionStr[0] === "0" && expressionStr.length <= 1) {
      setExpressionStr([numberBtnStr])
    } else if (!isValidExpression([...expressionStr, numberBtnStr])) {
      return
    } else {
      setExpressionStr([...expressionStr, numberBtnStr])
    }
  }

  const handleDecimalPointClick = () => {
    if (isResult) {
      setExpressionStr(["0."])
    } else if (!isValidExpression([...expressionStr, "."])) {
      return
    } else {
      setExpressionStr([...expressionStr, "."])
    }
    setIsResult(false)
  }

  const handleOperatorClick = (operator: string) => {
    const lastChar = expressionStr[expressionStr.length - 1]
    const lastCharIsOperator = lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === '/'
    if (lastCharIsOperator) {
      return
    } else {
      setExpressionStr([...expressionStr, operator])
    }
    setIsResult(false)
  }

  const handleDeleteClick = () => {
    if (expressionStr.length > 1) {
      setExpressionStr(expressionStr.slice(0, -1))
    } else {
      setExpressionStr(["0"])
      setIsResult(true)
    }
  }

  const handleResetClick = () => {
    setExpressionStr(["0"])
    setIsResult(true)
  }

  const handleEqualClick = () => {
    const result = Number(eval(expressionStr.join('')).toPrecision(10))
    setExpressionStr([result.toString()])
    setIsResult(true)
  }

  return (
    <>
      <div className="container">
        <div className="screen">{expressionStr}</div>
        <div className="buttons-container">
          <div className="button-row">
            <button className="button" onClick={() => handleNumberClick('7')}>7</button>
            <button className="button" onClick={() => handleNumberClick('8')}>8</button>
            <button className="button" onClick={() => handleNumberClick('9')}>9</button>
            <button className="button-del" onClick={handleDeleteClick}>DEL</button>
          </div>
          <div className="button-row">
            <button className="button" onClick={() => handleNumberClick('4')}>4</button>
            <button className="button" onClick={() => handleNumberClick('5')}>5</button>
            <button className="button" onClick={() => handleNumberClick('6')}>6</button>
            <button className="button" onClick={() => handleOperatorClick('+')}>+</button>
          </div>
          <div className="button-row">
            <button className="button" onClick={() => handleNumberClick('1')}>1</button>
            <button className="button" onClick={() => handleNumberClick('2')}>2</button>
            <button className="button" onClick={() => handleNumberClick('3')}>3</button>
            <button className="button" onClick={() => handleOperatorClick('-')}>-</button>
          </div>
          <div className="button-row">
            <button className="button" onClick={handleDecimalPointClick}>.</button>
            <button className="button" onClick={() => handleNumberClick('0')}>0</button>
            <button className="button" onClick={() => handleOperatorClick('/')}>/</button>
            <button className="button" onClick={() => handleOperatorClick('*')}>x</button>
          </div>
          <div className="button-row-last">
            <button className="button-reset" onClick={handleResetClick}>RESET</button>
            <button className="button-equal" onClick={handleEqualClick}>=</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
