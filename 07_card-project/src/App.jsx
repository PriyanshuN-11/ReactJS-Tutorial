import React from 'react'
import Card from './components/Card';
import User from './components/User';
const App = () => {
  return (
    <>
    <div className="parent">
      <Card/>
      <User name="priyanshu" age={23}/>
      <User name="raghav" age={57}/>
    </div>
    </>
  )
}

export default App
