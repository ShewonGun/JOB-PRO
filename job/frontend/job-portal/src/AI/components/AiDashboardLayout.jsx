import React from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layout/Navbar';

const AiDashboardLayout = ({ children }) => {
    const {user } = useAuth();
  return (
    <div>
        <Navbar/>

        {user && ( <div className='mt-20'> {children}</div>)}
    </div>
  )
}

export default AiDashboardLayout