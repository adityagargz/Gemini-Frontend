import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'

const Main = () => {
  return (
    <div className='main'>
        <div className='nav'>
            <p>Gemini</p>
            <img src={assets.gemini_icon} alt="" />
        </div>
        <div className='main-container'>
            <div className='greet'>
                <p><span>Hello, Aditya</span></p>
                <p>How can I help you ?</p>
            </div>
            <div className='cards'>
                <div className='card'>
                    <p>A lonely robot discovers music in a forgotten abandoned city.</p>
                    <img src={assets.a} alt="" />
                </div>
                <div className='card'>
                    <p>Write a mystery about a lighthouse keeper who vanishes overnight.</p>
                    <img src={assets.b} alt="" />
                </div>
                <div className='card'>
                    <p>Describe a world where shadows tell the future to strangers.</p>
                    <img src={assets.c} alt="" />
                </div>
                <div className='card'>
                    <p>Create a dialogue between a time traveler and their younger sel</p>
                    <img src={assets.d} alt="" />
                </div>
            </div>

            <div className='main-bottom'>
                <div className="search-box">
                    <input type="text" placeholder='Enter a prompt here' />
                    <div>
                        <img className="icon" src={assets.gallery_icon} alt="" />
                        <img className='icon' src={assets.mic_icon} alt="" />
                        <img className='icon' src={assets.send_icon} alt="" />
                    </div>
                </div>
                <p className="bottom-info">Gemini info including the information and data including your search history</p>
            </div>
        </div>
      </div>
  )
}

export default Main
