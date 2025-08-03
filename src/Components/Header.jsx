import React from 'react'
import './Header.css'
import HeaderBody from './HeaderBody.jsx'
import HeaderTop from './HeaderTop.jsx'

const Header = () => {
  return (
    <div>
        <div className='mainHeader'>
           <HeaderTop/>
           <HeaderBody/>
        </div>
    </div>
  )
}

export default Header
