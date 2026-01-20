import React from 'react'
import './FooterStyle.css'
import { FaFacebook } from "react-icons/fa6"
import { FaInstagram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
const Footer = () => {
  return (
    <div className='Footer'>
        <div className='Box'>
            <p>© All copyrights are reserved. B-World 2022. </p>
                <div className='buttons'>
                    <a href='https://www.facebook.com/raghad.najjar.73?mibextid=ZbWKwL' target="_blank">
                    <FaFacebook /></a>
                    <a href="https://t.me/Raghad_Najjar" target="_blank"><FaInstagram/></a>
                    <a href="https://github.com/Ragahad-najjar" target="_blank">< FaGithub/></a>               
                </div>
        </div>
    </div>
  )
}

export default Footer