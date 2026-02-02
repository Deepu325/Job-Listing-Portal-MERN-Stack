import React, { useState, useContext } from "react";
import { Label } from "../label";
import { Input } from "../input";
import { RadioGroup } from "../radio-group";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import api from "../../../utils/api";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2, Eye, EyeOff, Briefcase, User } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "Job Seeker",
  });
  const [showPassword, setShowPassword] = useState(false);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await api.post("/api/auth/login", input);
      if (res.data.token) {
        toast.success("Welcome back!", {
          description: "You have successfully logged in.",
        });
        login(res.data.token, res.data.user);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Login Failed", {
        description: error.response?.data?.message || "Please check your credentials and try again.",
      });
    } finally {
      dispatch(setLoading(false));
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
            Welcome Back
          </h1>
          <p className="text-sm text-gray-500">
            Sign in to continue your journey
          </p>
        </div>

        <form className="mt-8 space-y-6 relative z-10" onSubmit={submitHandler}>
          <div className="space-y-5">
            <div className="group">
              <Label className="text-gray-700 font-semibold mb-1.5 block group-focus-within:text-green-600 transition-colors">Email Address</Label>
              <Input
                type="email"
                name="email"
                value={input.email}
                onChange={changeEventHandler}
                placeholder="Ex. samwalker@gmail.com"
                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none hover:bg-white"
              />
            </div>

            <div className="relative group">
              <Label className="text-gray-700 font-semibold mb-1.5 block group-focus-within:text-green-600 transition-colors">Password</Label>
              <div className="relative mt-1">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={input.password}
                  onChange={changeEventHandler}
                  placeholder="Enter your password"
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
            {loading ? (
              <button
                disabled
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-green-600 to-lime-600 cursor-not-allowed opacity-80 shadow-lg"
              >
                <Loader2 className="animate-spin h-5 w-5 mr-2" />
                Signing in...
              </button>
            ) : (
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-700 hover:to-lime-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Sign In
              </button>
            )}
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-green-600 hover:text-green-700 transition-colors hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
