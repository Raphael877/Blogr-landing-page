import React from 'react'
import './Secvh.css'
import img1 from '../assets/illustration-editor-desktop.svg'

const secondvh = () => {
  return (
   <div className='secvh'> 
   <div className='Design'><h1>Designed for the future</h1></div>
   <div className='pre'>
    <div className='secvh_wrapper'>
      
      <div className='introrob'>
        <div className='intro'>
          <h3>Introduction to an extensible editor</h3>
          <p>Blogr features an exceedingly intuitive interface which lets you focus on one thing; creating content. The editor supports management of multiple blogs and allows easy manipulation of embeds such as images, videos, and markdown. Extensibility with plugins and themes provides easy ways to add functionality or change the looks of a blog.</p>
        </div>
        <div className='rob'>
          <h3>Robust content management</h3>
          <p>Flexible content management enables users to easily move through posts. Increase the usability of your by adding customized categories, sections, format, or flow. With this functionality, you're in full control</p>
        </div>
      </div>
    </div>
    <img src={img1} className='img1'/>
    </div>
   </div> 
  )
}

export default secondvh
