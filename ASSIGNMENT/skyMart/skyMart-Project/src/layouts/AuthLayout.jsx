import React from 'react'
import  LoginPageDesign from '../components/LoginPageDesign';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
 


      <div>
         <Outlet/>    
    </div>
  )
}

export default AuthLayout;