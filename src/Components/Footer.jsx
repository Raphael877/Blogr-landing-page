import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer_wrapper'>
            <div className='inner_wrapper'>
                <div className='first'><h4>Blogr</h4></div>
                <div className='second'>
                    <div className='prod'>
                        <div className='prod1'><h4>Product</h4></div>
                        <p>Overview</p>
                        <p>Pricing</p>
                        <p>Marketplace</p>
                        <p>Features</p>
                        <p>Integration</p>
                    </div>
                </div>
                <div className='second'>
                    <div className='prod'>
                        <div className='prod1'><h4>Company</h4></div>
                        <p>About</p>
                        <p>Team</p>
                        <p>Blog</p>
                        <p>Careers</p>
                    </div>
                </div>
                <div className='second'>
                    <div className='prod'>
                        <div className='prod1'><h4>Connect</h4></div>
                        <p>Contact</p>
                        <p>Newsletter</p>
                        <p>LinkedIn</p>
                    </div>
                </div>
            </div>
        </div>  
    </div>
  )
}

export default Footer
