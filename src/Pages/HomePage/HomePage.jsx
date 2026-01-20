import React, { useEffect, useState } from 'react'
import TopHeader from '../../components/header/TopHeader/TopHeader'
import BtmHeader from '../../components/header/BtmHeader/BtmHeader'
import Hero from '../../components/Hero/Hero'
import HeroImg from '../../assets/img/HeroImg.png'
import Products from '../../components/Products/Products'
import Footer from '../../components/Footer/Footer'

const HomePage = () => {
  return (
    <div className='HomePage'>
      <BtmHeader/>
      <Hero  img={HeroImg} title= "Discover the Future of Style and Technology" text="Explore our collection of smart watches and trendy accessories that combine elegance and innovation. Enhance your lifestyle with our advanced products!"
        Btn="Shop Now"/>
      <Products/>
      <Footer/>
    </div>
  )
}

export default HomePage