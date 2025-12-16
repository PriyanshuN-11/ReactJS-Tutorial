import React from 'react'

const App = () => {
  return (
    <>
    <div className="parent">
      <div className="card">
        <div className="top">
          <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Amazon_icon.svg/3840px-Amazon_icon.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="" />
          <button>Save </button>
        </div>
        <div className="center">
          <div className="text">
            <h3>Amazon</h3>
            <p>5 days ago</p>
          </div>
          <h2>Senior Front-End Developer</h2>
          <div className="buttons">
            <button>Part-time</button>
            <button>Senor Level</button>
          </div>
        </div>
          <div className="bottom">
            <div className="border">
            <div className="text">
              <h4>$140/hr</h4>
              <p>Mumbai, India</p>
            </div>
            <button>Apply Now</button>

            </div>
          </div>
      </div>
    </div>
    </>
  )
}

export default App
