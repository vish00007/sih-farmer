import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const loginSchema = z.object({
  mobile: z.string().regex(/^\d{10}$/, "Please enter a valid 10-digit mobile number."),
  password: z.string().min(6, "Password must be at least 6 characters long."),
});

export default function Login() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const OnSubmit = async (data) => {
    setServerError("");
    try {
      // 1️⃣ Login API
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) {
        setServerError(result.msg || "Login failed");
        return;
      }

      const token = result.token;
      localStorage.setItem("token", token);

      // 2️⃣ Fetch profile to check completeness
      const profileRes = await fetch("http://localhost:5000/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const profileData = await profileRes.json();

      if (!profileData.isComplete) {
        navigate("/complete-profile"); // redirect to profile page
      } else {
        navigate("/dashboard"); // redirect to dashboard
      }

    } catch (err) {
      setServerError("Server error. Please try again later.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-50 via-emerald-100 to-green-200 px-4">
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">
        <h1 className="text-3xl text-green-700 font-bold">Login to KrishMitra</h1>
        <div className="mt-2">Access AI-driven insights to farmers</div>

        <form className="mt-6" onSubmit={handleSubmit(OnSubmit)}>
          <label className="block text-left text-black mt-4">
            Mobile
            <input
              {...register("mobile")}
              type="text"
              placeholder="Mobile Number"
              className="mt-2 p-2 border border-gray-300 rounded-lg w-full"
            />
          </label>
          {errors.mobile && <div className="text-red-500 text-left text-sm mt-1">{errors.mobile.message}</div>}

          <label className="block text-left text-black mt-4">
            Password
            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className="mt-2 p-2 border border-gray-300 rounded-lg w-full"
            />
          </label>
          {errors.password && <div className="text-red-500 text-left text-sm mt-1">{errors.password.message}</div>}

          {serverError && <div className="text-red-500 text-left text-sm mt-1">{serverError}</div>}

          <button
            type="submit"
            className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-4">
          <p>
            Don't have an account?
            <Link
              to="/signup"
              className=" ml-2 text-green-700 font-semibold hover:underline"
            >
              SignUp
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
