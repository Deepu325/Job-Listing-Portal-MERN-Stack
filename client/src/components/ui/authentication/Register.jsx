import React, { useState } from "react";
import { Label } from "../label";
import { Input } from "../input";
import { RadioGroup } from "../radio-group";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../../services/authService";
import { Loader2, Eye, EyeOff, User, Briefcase, Mail, Phone } from "lucide-react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";

const Register = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
    role: "Job Seeker",
    phoneNumber: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!input.name || !input.email || !input.password) {
      setError("All fields are required");
      return false;
    }
    if (!input.email.match(/^\S+@\S+\.\S+$/)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (input.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    return true;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    try {
      setLoading(true);
      await authService.register(input);
      navigate("/login");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-lime-50 px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full space-y-8 bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 to-lime-500"></div>

        <div className="text-center relative z-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Create Account
          </h1>
          <p className="text-sm text-gray-500">
            Join us to find your dream job
          </p>
        </div>

        <form className="mt-8 space-y-6 relative z-10" onSubmit={submitHandler}>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium text-center border border-red-100"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-4">
            <div className="group">
              <Label className="text-gray-700 font-semibold mb-1.5 block group-focus-within:text-green-600 transition-colors">Full Name</Label>
              <div className="relative mt-1">
                <Input
                  type="text"
                  name="name"
                  value={input.name}
                  onChange={changeEventHandler}
                  placeholder="e.g. Sam Walker"
                  className="block w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none hover:bg-white"
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-green-600 transition-colors" />
              </div>
            </div>

            <div className="group">
              <Label className="text-gray-700 font-semibold mb-1.5 block group-focus-within:text-green-600 transition-colors">Email Address</Label>
              <div className="relative mt-1">
                <Input
                  type="email"
                  name="email"
                  value={input.email}
                  onChange={changeEventHandler}
                  placeholder="name@example.com"
                  className="block w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none hover:bg-white"
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-green-600 transition-colors" />
              </div>
            </div>

            <div className="group">
              <Label className="text-gray-700 font-semibold mb-1.5 block group-focus-within:text-green-600 transition-colors">Phone Number</Label>
              <div className="relative mt-1">
                <Input
                  type="tel"
                  name="phoneNumber"
                  value={input.phoneNumber}
                  onChange={changeEventHandler}
                  placeholder="+1 (555) 000-0000"
                  className="block w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none hover:bg-white"
                />
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-green-600 transition-colors" />
              </div>
            </div>

            <div className="group">
              <Label className="text-gray-700 font-semibold mb-1.5 block group-focus-within:text-green-600 transition-colors">Password</Label>
              <div className="relative mt-1">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={input.password}
                  onChange={changeEventHandler}
                  placeholder="Create a strong password"
                  className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none pr-12 hover:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <Label className="text-gray-700 font-semibold mb-3 block">I am a...</Label>
              <RadioGroup className="grid grid-cols-2 gap-4">
                <label className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${input.role === 'Job Seeker'
                    ? 'border-green-500 bg-green-50 shadow-md transform -translate-y-1'
                    : 'border-gray-100 hover:border-green-200 hover:bg-gray-50 hover:shadow-sm'
                  }`}>
                  <Input
                    type="radio"
                    name="role"
                    value="Job Seeker"
                    checked={input.role === "Job Seeker"}
                    onChange={changeEventHandler}
                    className="sr-only"
                  />
                  <User className={`w-8 h-8 mb-2 transition-colors ${input.role === 'Job Seeker' ? 'text-green-600' : 'text-gray-400'}`} />
                  <span className={`text-sm font-bold ${input.role === 'Job Seeker' ? 'text-green-900' : 'text-gray-500'}`}>Job Seeker</span>
                </label>

                <label className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${input.role === 'Employer'
                    ? 'border-green-500 bg-green-50 shadow-md transform -translate-y-1'
                    : 'border-gray-100 hover:border-green-200 hover:bg-gray-50 hover:shadow-sm'
                  }`}>
                  <Input
                    type="radio"
                    name="role"
                    value="Employer"
                    checked={input.role === "Employer"}
                    onChange={changeEventHandler}
                    className="sr-only"
                  />
                  <Briefcase className={`w-8 h-8 mb-2 transition-colors ${input.role === 'Employer' ? 'text-green-600' : 'text-gray-400'}`} />
                  <span className={`text-sm font-bold ${input.role === 'Employer' ? 'text-green-900' : 'text-gray-500'}`}>Employer</span>
                </label>
              </RadioGroup>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={`group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white transition-all shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-0.5 active:translate-y-0 ${loading
                  ? "bg-gradient-to-r from-green-600 to-lime-600 opacity-80 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-700 hover:to-lime-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                }`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5 mr-2" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-green-600 hover:text-green-700 transition-colors hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
