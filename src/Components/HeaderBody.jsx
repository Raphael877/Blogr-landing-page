import React from 'react'
import './HeaderBody.css'

const HeaderBody = () => {
  return (
    <div className='HeaderBody_wrapper'>
        <h1>A modern publishing platform</h1>
        <p>Grow your audience and build your online brand</p>
        <div className='HeaderBody_btn'>
            <button className='startbtn'>Start For Free</button>
            <button className='learnbtn'>Learn More</button>
        </div>
    </div>
  )
}

export default HeaderBody
