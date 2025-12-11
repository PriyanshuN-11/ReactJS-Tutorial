import React from 'react'
import Card from './components/Card.jsx'

const App = () => {
  const name = "Priyanshu Negi";
  return (
    <div>
      <Card />
      {Card()}
      {name}
    </div>
  )
}

export default App
