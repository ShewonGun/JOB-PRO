import React from 'react'
import { useContext } from 'react'
import { useAuth } from '../../../context/AuthContext'
import Navbar from '../../../components/layout/Navbar'

const ResumeDashboardLayout = ({children, activeMenu}) => {
    const {user} = useAuth();
  return (
    <div>
        <Navbar activeMenu={activeMenu} />

        {user &&  <div className='container mx-auto pt-15 pb-4'> {children}</div>}
    </div>
  )
}

export default ResumeDashboardLayout