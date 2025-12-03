import React from 'react'
import HeaderSection from '../components/HeaderSection'
import FeaturesSection from '../components/FeaturesSection'
import FastoFeaturesSection from '../components/FastoFeaturesSection'
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import FASTOSection from '../components/FASTOSection.jsx';
import FASTOCarouselSection from '../components/FASTOCarouselSection.jsx';

const Home = () => {
  return (
    <>
      <Navbar/>
    <HeaderSection/>  
    <FeaturesSection/>
    <FastoFeaturesSection/>
    <FASTOSection/>
    <FASTOCarouselSection/>
    <Footer/>
    </>
  )
}

export default Home