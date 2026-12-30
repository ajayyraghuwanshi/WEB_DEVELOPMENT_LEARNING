import React from "react";
import { Zap } from "lucide-react";
import LoginPage from "../pages/LoginPage";

const LoginPageDesign = () => {
  return (
   <div className="flex  h-screen w-full bg-[#0d0d0d] text-white">
      <div
      className="hidden lg:flex w-1/2  flex-col relative
                      overflow-hidden bg-[#111111]
                      border-r border-white p-12 xl:p-12"
    >
 

      {/* Logo */}
      <div className="relative flex items-center gap-4">
        <div
          className="bg-[#caff00] text-black rounded-2xl
                          size-10 flex items-center justify-center"
        >
          <Zap size={25} className="fill-black stroke-[#caff00]" />
        </div>

        <h1 className=" font-heading  text-2xl font-stretch-0% font-bold">
          Sky<span className="text-volt">Mart</span>
        </h1>
      </div>

      <div className=" flex  items-center h-full">
        {/* Center content */}
        <div className="relative flex flex-1 flex-col justify-center">

                  {/* Background glow */}
          <div
            className="absolute   -left-30 top-0
                  w-64 h-64 rounded-full
                  bg-[#caff00]/9 blur-[50px]
                  pointer-events-none"
          />

          <p className="font-body text-volt font-medium text-sm    ">
            WELCOME BACK
          </p>

          <h2 className=" font-heading font-bold text-5xl leading-tight mt-4">
            Shop the future.
            <br />
            <span className="text-volt">Today.</span>
          </h2>

          <p
            className="font-body mt-6 text-gray-400 text-base
                        max-w-lg"
          >
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>

          {/* Stats */}
                {/* Background glow */}

          <div
            className="absolute    left-120 top-1/3
                  w-64 h-64 rounded-full
                  bg-[#caff00]/5 blur-[100px]
                  pointer-events-none"
          />

          <div className=" grid grid-cols-3 gap-5 mt-10 h-20">
            <div className="border border-gray-400 rounded-[20px] flex flex-col items-center justify-center">
              <p className="font-heading text-volt text-xl font-bold">20K+</p>
              <p className="font-body text-gray-400 text-xs">Products</p>
            </div>

            <div className="border border-gray-400 rounded-[20px] flex flex-col items-center justify-center">
              <p className="font-heading text-volt text-xl font-bold">50K+</p>
              <p className="font-body text-gray-400 text-xs">Users</p>
            </div>

            <div className="border border-gray-400 rounded-[20px] flex flex-col items-center justify-center">
              <p className="font-heading text-volt text-xl font-bold">4.9★</p>
              <p className="font-body text-gray-400 text-xs">Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <LoginPage/>
    

   </div>
  );
};

export default LoginPageDesign;
