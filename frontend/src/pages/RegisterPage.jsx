import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../lib/axios";

const RegisterPage = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState("signup");

  const navigate = useNavigate();

  const isSignup = mode === "signup";

  const {register, handleSubmit, reset, formState: { errors }} = useForm();

  // Handle form submission
  const onSubmit = async (data) => {

    if (isSignup) {

      try {
        console.log("Sending signup request...");
        await api.post("/signup", {
          full_name: data.full_name,
          email: data.email,
          password: data.password
        });
        toast.success("Your account has been created successfully.");
        setMode("login");

        // Retain email but clear other fields
        reset({
          full_name: "",
          email: data.email,
          password: ""
        });
        setShowPassword(false);
      } catch (error) {

        console.error(error);
        toast.error(
          error.response?.data?.message || "Failed to create account."
        );
      }

    } else {

      try {

        const response = await api.post("/login", {
          email: data.email,
          password: data.password
        });

        // Extract JWT
        const token = response.data.token;

        // Store JWT
        localStorage.setItem("token", token);

        toast.success("Successfully logged in.");

        // Navigate to homepage
        navigate("/product");

      } catch (error) {

        console.error(error);

        toast.error(
          error.response?.data?.message || "Failed to log in."
        );

      }

    }

  };


  return (

    <div>

      <div className="min-h-screen bg-[#f1efff] flex items-center justify-center p-5">

        <div className="bg-white w-full max-w-md rounded-2xl shadow-lg px-7 py-8 sm:px-10">

          {/* Back button */}

          <div className="mb-4">

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-500 hover:text-[#673ab7] transition text-sm"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
                <path d="M20 12H9" />
              </svg>

              Back

            </button>

          </div>


          {/* Logo */}

          <div className="flex flex-col items-center mb-6">

            <div className="text-[#673ab7] mb-2">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 8h14l1 13H4L5 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>

            </div>

            <h2 className="text-xl font-bold text-gray-900">
              ShopEase
            </h2>

          </div>


          {/* Heading */}

          <div className="text-center mb-7">

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {isSignup ? "Sign Up" : "Log In"}
            </h1>

            <p className="text-sm text-gray-500">
              {isSignup
                ? "Create an account and enjoy a better shopping experience"
                : "Welcome back! Log in to continue shopping"}
            </p>

          </div>


          {/* Form */}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
          >

            {/* Full Name */}

            {isSignup && (

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21a7 7 0 0 1 14 0" />
                  </svg>

                </span>

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none focus:border-[#673ab7] focus:ring-2 focus:ring-purple-100 transition"
                  {...register("full_name", {
                    required: "Full name is required.",
                    minLength: {
                      value: 2,
                      message: "Full name must contain at least 2 characters."
                    }
                  })}
                />

                {errors.full_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.full_name.message}
                  </p>
                )}

              </div>

            )}


            {/* Email */}

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>

              </span>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none focus:border-[#673ab7] focus:ring-2 focus:ring-purple-100 transition"
                {...register("email", {
                  required: "Email is required.",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Please enter a valid email address."
                  }
                })}
              />

              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}

            </div>


            {/* Password */}

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>

              </span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full h-12 pl-11 pr-12 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 outline-none focus:border-[#673ab7] focus:ring-2 focus:ring-purple-100 transition"
                {...register("password", {
                  required: "Password is required.",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters."
                  },
                  maxLength: {
                    value: 12,
                    message: "Password must not exceed 12 characters."
                  }
                })}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}

            </div>


            {/* Submit button */}

            <button
              type="submit"
              className="w-full h-12 mt-1 rounded-xl bg-gradient-to-r from-[#673ab7] to-[#7541c8] text-white font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition"
            >
              {isSignup ? "Sign Up" : "Log In"}
            </button>

          </form>


          {/* Switch between signup and login */}

          <div className="text-center text-xs text-gray-500 mt-6">

            {isSignup ? (

              <p>
                Already have an account?{" "}

                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setShowPassword(false);
                    reset({ email: "", password: "" });
                  }}
                  className="text-[#673ab7] font-semibold hover:underline"
                >
                  Log In
                </button>

              </p>

            ) : (

              <p>
                Don't have an account?{" "}

                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setShowPassword(false);
                    reset({ full_name: "", email: "", password: "" });
                  }}
                  className="text-[#673ab7] font-semibold hover:underline"
                >
                  Sign Up
                </button>

              </p>

            )}

            <div className="text-center text-xs text-gray-500 mt-6">

              <Link to="/forgot-password">
                Forgot your password?
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};

export default RegisterPage;