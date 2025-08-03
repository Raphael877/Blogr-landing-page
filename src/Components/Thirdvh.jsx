import React from 'react'
import './Thirdvh.css'
import img2 from '../assets/illustration-phones.svg'
import img3 from '../assets/bg-pattern-circles.svg'

const Thirdvh = () => {
  return (
    <div className='Thirdvh'>
        <img src={img3} className='img3'/>
        <img src={img2} className='img2'/>
        <div className='main_third'>
            <div className='thirdbody'>      
                <div className='state_wrapper'>
                    <div className='state'>
                        <h3>State of the Art Infrastructure</h3>
                        <p>With reliability and speed in mind, worldwide data centers provide the backbone for ultr-fast connectivity. This ensures your site will load instantly, no matter where your readers are, keeping your site competitive.</p>
                     </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Thirdvh
