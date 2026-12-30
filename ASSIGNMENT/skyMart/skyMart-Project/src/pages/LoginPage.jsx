import { ArrowRight } from "lucide-react";
import useAuth from "../hooks/useAuth";

const LoginPage = () => {
  const { navigate, handleSubmit, register, loginFormSubmit, errors } =
    useAuth();
  return (
    <div className="w-1/2 h-full flex justify-center items-center">
      <div className="w-110 h-90 bg-[#111111] border flex flex-col justify-center items-center rounded-3xl px-10 py-8 border-white/10">
        {/* Heading */}
        <div className="w-full">
          <h1 className="text-2xl font-body font-bold">Sign in</h1>
          <p className="font-body text-sm text-[#707070]">
            Enter your credentials to continue
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={handleSubmit(loginFormSubmit)}
          className="w-full flex flex-col gap-4 mt-10"
        >
          <div>
            <input
              {...register("email", {
                required: "email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid @ email address",
                },
              })}
              placeholder="Email address"
              type="text"
              className="text-white bg-[#1d1d1d] border border-white/10 w-full h-12 rounded-2xl p-4 outline-none focus:border-[#c8f400] transition"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <input
              {...register("password", {
                required: "Password is required ",
              })}
              placeholder="Password"
              type="password"
              className="text-white bg-[#1d1d1d] border border-white/10 w-full h-12 rounded-2xl p-4 outline-none focus:border-[#c8f400] transition"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.password.message}
              </p>
            )}
          </div>

          <button className="flex justify-center items-center font-bold rounded-2xl gap-2 h-12 bg-[#c8f400] text-black hover:bg-[#b5dc00] transition">
            Sign in <ArrowRight />
          </button>
        </form>

        {/* Register Navigation */}
        <div className="flex items-center gap-1 mt-5 text-sm">
          <p className="text-[#707070]">Don't have an account?</p>

          <button
            onClick={() => {
              navigate("/register");
            }}
            type="button"
            className="text-[#c8f400] font-bold hover:underline"
          >
            Create one
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
