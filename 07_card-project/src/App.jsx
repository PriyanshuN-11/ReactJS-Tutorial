import React from 'react'
import Card from './components/Card';
import User from './components/User';
const App = () => {
  const arr = ["priyanshu", "raghav", "sachin", "saurabh"];
  return (

    <>
    <div className="parent">
      <Card/>
      <User name={arr[0]} age={20}/>
      <User name={arr[1]} age={21}/>
      <User name={arr[2]} age={22}/>
    </div>
    </>
  )
}

export default App
