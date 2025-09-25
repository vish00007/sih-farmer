import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const signupSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long."),
  mobile: z.string().regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number."),
  password: z.string().min(6, "Password must be at least 6 characters long."),
});

export default function Signup() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    setServerError(""); // reset previous errors
    try {
      const res = await fetch("http://localhost:5000/auth/signup", { // <- corrected URL
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      let result;
      try {
        result = await res.json();
      } catch {
        const text = await res.text();
        console.error("Response not JSON:", text);
        setServerError("Server returned invalid response");
        return;
      }

      if (!res.ok) {
        setServerError(result.error || result.msg || "Something went wrong");
      } else {
        alert(result.msg || "Signup successful");
        navigate("/login"); // redirect to login page
      }
    } catch (err) {
      setServerError("Server error. Please try again later.");
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-r from-green-50 via-emerald-100 to-green-200">
      {/* Left column (image) */}
      <div className="hidden md:flex w-1/2">
        <img
          src="KrishMitra_Signup_Left_Column_Teal.jpg"
          alt="Signup"
          className="w-4/5 h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition duration-500"
        />
      </div>

      {/* Right column (form) */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 px-6 lg:px-16">
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl p-10 w-full max-w-md">
          <h1 className="text-4xl font-extrabold text-green-700 mb-3 text-center">
            Join <span className="text-emerald-600">KrishMitra</span>
          </h1>
          <p className="text-gray-600 text-center mb-8 text-lg">
            🌱 Empowering Farmers with <span className="font-semibold">AI-driven insights</span>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              {...register("name")}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}

            <input
              type="tel"
              placeholder="Mobile Number"
              {...register("mobile")}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>}

            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className="mt-2 p-2 border border-gray-300 rounded-lg w-full"
            />
            {errors.password && <div className="text-red-500 text-left text-sm mt-1">{errors.password.message}</div>}

            {serverError && <div className="text-red-500 text-left text-sm mt-1">{serverError}</div>}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg shadow-md hover:from-green-700 hover:to-emerald-700 transition transform hover:scale-105"
            >
              SignUp
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-700 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-green-700 font-semibold hover:underline">
              Login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
