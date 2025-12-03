import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FASTOHeroSection from '../components/FASTOHeroSection'
import FASTOSection from '../components/FASTOSection'
import ServicesSection2 from '../components/ServicesSection2'

const Services = () => {
  return (
    <>
    <Navbar/>
    <ServicesSection2/>
    <FASTOSection/>

    <FASTOHeroSection/>
    <Footer/>
    </>
  )
}

export default Services