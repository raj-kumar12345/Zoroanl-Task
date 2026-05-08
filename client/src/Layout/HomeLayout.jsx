import React from 'react'
import CompanyList from '../pages/CompanyList'
import Navbar from '../components/Navbar'
import FilterBar from '../components/FilterBar'
import CompanyCard from '../components/CompanyCard'
import { Outlet } from "react-router";


const HomeLayout = () => {


  return (
    <div className='mb-7' >
        <Navbar />

        <Outlet />
    </div>
  )
}

export default HomeLayout