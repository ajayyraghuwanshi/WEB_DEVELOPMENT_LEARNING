import React from "react";

import { Zap, User, Mail, Lock, Eye, ArrowRight } from "lucide-react";
import useAuth from "../hooks/useAuth";

const RegisterPage = () => {
  const { navigate, getValues, register, registerFormHandle, handleSubmit, errors } =
    useAuth();
  return (
    <div className=" h-screen w-full bg-[#0d0d0d] flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-9">
        <div className="w-9 h-9 rounded-xl p-2 bg-[#c8f400] flex justify-center items-center">
          <Zap size={18} className="text-black fill-black" />
        </div>

        <h1 className="text-xl font-bold text-white">
          Sky<span className="text-[#c8f400]">Mart</span>
        </h1>
      </div>

      {/* Register Card */}
      <div className="w-full max-w-[30%] bg-[#111111] border border-white/10 rounded-[30px] px-8 py-9">
        {/* Heading */}
        <div className="w-full mb-8">
          <h1 className="text-2xl font-bold text-white">Create account</h1>

          <p className="text-[#707070] text-sm ">
            Join SkyMart and start shopping
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(registerFormHandle)}
          className="w-full flex flex-col gap-3"
        >
          {/* Full Name */}
          <div>
            <div className="w-full h-12 flex items-center gap-4 px-4 bg-[#1d1d1d] border border-white/10 rounded-[20px] focus-within:border-[#c8f400]">
              <User size={19} className="text-[#707070]" />

              <input
                {...register("name", {
                  required: "Name is required",
                })}
                type="text"
                placeholder="Full name"
                className="w-full h-full bg-transparent outline-none text-white placeholder:text-[#707070] text-base"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <div className="w-full h-12 flex items-center gap-4 px-4 bg-[#1d1d1d] border border-white/10 rounded-[20px] focus-within:border-[#c8f400]">
              <Mail size={19} className="text-[#707070]" />

              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Enter a valid @ email address",
                  },
                })}
                placeholder="Email address"
                className="w-full h-full bg-transparent outline-none text-white placeholder:text-[#707070] text-base"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.email.message}
              </p>
            )}
          </div>
          {/* Password */}
          <div>
            <div className="w-full h-12 flex items-center gap-4 px-4 bg-[#1d1d1d] border border-white/10 rounded-[20px] focus-within:border-[#c8f400]">
              <Lock size={19} className="text-[#707070]" />

              <input
                {...register("password", {
                  required: "Create your password",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message:
                      "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.",
                  },
                })}
                type="password"
                placeholder="Password (min 6 chars)"
                className="w-full h-full bg-transparent outline-none text-white placeholder:text-[#707070] text-base"
              />

              <Eye size={19} className="text-[#707070] cursor-pointer" />
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.password.message}
              </p>
            )}
          </div>
          {/* Confirm Password */}
          <div>
            <div className="w-full h-12 flex items-center gap-4 px-4 bg-[#1d1d1d] border border-white/10 rounded-[20px] focus-within:border-[#c8f400]">
              <Lock size={19} className="text-[#707070]" />

              <input
                {...register("confirmPassword", {
                  required: "Confirm password is required",

                  validate: (value) =>
                    value === getValues("password") || "Passwords do not match",
                })}
                type="password"
                placeholder=" Confirm password"
                className="w-full h-full bg-transparent outline-none text-white   placeholder:text-[#707070] text-base"
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Create Account Button */}
          <button className="w-full h-12 mt-0 rounded-[20px] bg-[#c8f400] text-black  text-lg flex justify-center items-center gap-3 hover:bg-[#b5dc00] transition-all">
            Create Account
            <ArrowRight size={21} />
          </button>
        </form>

        {/* Login Link */}
        <div className="flex justify-center items-center gap-1 mt-8 text-base">
          <p className="text-[#707070]">Already have an account?</p>

          <button
            onClick={() => {
              navigate("/login");
            }}
            type="button"
            className="text-[#c8f400] font-bold hover:underline"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
