import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import { MainPageDataProvider } from '../context/MainLayoutContext'

const MainLayout = () => {
  return (
    
    <MainPageDataProvider>
       <div className='h-screen' > 
        <Navbar/>
     <div className="bg-[#0d0d0d] relative px-40 overflow-auto h-[calc(100%-60px)] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] ">
  <Outlet />
</div>
  {/* Your content */}
          
</div>
    </MainPageDataProvider>
       
   
  )
}

export default MainLayout