import React from 'react'
import './TopHeaderStyle.css'
import { Link } from 'react-router-dom'
import Logo from '../../../assets/img/Logo.png'
import { TiShoppingCart } from "react-icons/ti";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa"

const TopHeader = () => {
  return (
    <div className='TopHeader'>
      <div className="container">
        <Link to="/"className='Logo'><img src={Logo} /></Link>
        <div className='BoxSearch_container'><form action="" className="SearchBox">
          <input type="text" name='Search' id='Search' autoComplete='off' placeholder='Search For Products' />
          <button type='submit'><FaSearch /></button>
        </form></div>
        <div className="HeaderIcons">
        <div className="icons">
          <TiShoppingCart />
          <span className='Count'>0</span>
        </div>
      </div>
      </div>
      
      
    </div>
  )
}

export default TopHeader