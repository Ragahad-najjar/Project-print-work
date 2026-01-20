import React from 'react'
import './HeroStyle.css'
const Hero = (props) => {
    return (
    <div className='Hero'>
        <div className='HeroLeft'>
            <h1>{props.title}</h1> 
            <p>{props.text}</p>
            <button className='HeroBtn'>{props.Btn}</button>
        </div>
        <div className='HeroRight'>
            <img src={props.img}/>
        </div>
    </div>
    )
}

export default Hero