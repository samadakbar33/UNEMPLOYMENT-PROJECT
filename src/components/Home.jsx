import React from 'react'
import NavBra from './NavBra'
import { Hero } from './HeroSection'
import { RecentJobs } from './RecentJobs'
import WhyJobstart from './WhyJobstart'
import Blog from './blogs'
import SubscribeNewsletter from './SubscribeNewsletter '
import Footer from './Footer'

const Home = () => {
  return (
    <>
    <NavBra/>
    <Hero/>
    <RecentJobs/>
    <WhyJobstart/>
    <Blog/>
    <SubscribeNewsletter/>
    <Footer/>
    </>
  )
}

export default Home