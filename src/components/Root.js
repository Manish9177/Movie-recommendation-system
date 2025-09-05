import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

function Root() {
  return (
    <div className='bg-dark'>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Root