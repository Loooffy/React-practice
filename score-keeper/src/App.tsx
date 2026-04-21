import { useState } from 'react'
import './App.css'

function App() {
  const [teamOneScore, setTeamOneScore] = useState(0)
  const [teamTwoScore, setTeamTwoScore] = useState(0)

  return (
    <>
      <div className="container">
        <h1>Score Keeper</h1>
        <h2>Team One: {teamOneScore}</h2>
        <button onClick={(() => setTeamOneScore(teamOneScore + 1))}>+ 1 Team One</button>
        <h2>Team Two: {teamTwoScore}</h2>
        <button onClick={(() => setTeamTwoScore(teamTwoScore + 1))}>+ 1 Team Two</button>
      </div >
    </>
  )
}

export default App
