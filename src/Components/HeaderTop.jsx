import React from 'react'
import './HeaderTop.css'
import img1 from '../assets/icon-arrow-light.svg'

const HeaderTop = () => {
  return (
    <div className='HeaderTop_wrapper'>
        <div className='companyinfo'>
            <div className='companyname'><h4>Blogr</h4></div>
            <div className='pcc'>
                <div className='pro'>
                    Product
                    <img src={img1} className='icons'/>
                </div>
                <div className='com'>
                    Company
                    <img src={img1} className='icons'/>
                </div>
                <div className='con'>
                    Connect
                    <img src={img1} className='icons'/>
                </div>
            </div>
        </div>
        <div className='headerTop_btn'>
            <button className='login_btn'>Login</button>
            <button className='signup_btn'>Sign Up</button>
        </div>
    </div>
  )
}

export default HeaderTop
