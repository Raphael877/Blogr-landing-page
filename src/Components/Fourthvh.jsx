import React from 'react'
import './Fourthvh.css'
import img4 from '../assets/illustration-laptop-desktop.svg'

const Fourthvh = () => {
  return (
    <div className='Fourthvh'>
        <img src={img4} className='img4' />
        <div className='fourthvh_wrapper'>
            <div className='innerwrap'>
                <div className='innertop'>
                    <h3>Free, open, simple</h3>
                    <p>Blogr is a free and open source application backed by a large community of helpful developers. It suppports features such as code syntax highlighting, RSS feeds, social media integration, third-party commenting tools, and works seamlessly with Google Analytics. The architecture is clean and is relatively easy to learn.</p>
                </div>
                <div className='innerbottom'>
                    <h3>Powerful tooling</h3>
                    <p>Batteries included. We built a simple and straightforward CLI tool that makes customization and deployment a breeze, but capable of producing even the most complicated sites.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Fourthvh
