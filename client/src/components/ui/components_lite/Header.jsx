import React, { useContext } from "react";
import { Button } from "../button";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { Users, ArrowRight, Sparkles } from "lucide-react";

const Header = () => {
  const { user } = useContext(AuthContext);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center px-4 pt-0 pb-24 overflow-hidden bg-transparent">
      {/* Background elements (optional, kept subtle if needed, or rely on global bg) */}

      <div className="text-center max-w-5xl mx-auto space-y-6 relative z-10 w-full">

        {/* Pill Badge */}
        <div className="flex justify-center animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-50 border border-green-100 shadow-sm transition-all hover:bg-green-100/50">
            <Sparkles className="w-4 h-4 text-[#16A34A]" />
            <span className="text-sm font-medium text-gray-700">No.1 Career Embarking Website</span>
            <span className="bg-[#16A34A] text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide">NEW</span>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1] animate-slideUp">
          Search, Apply & <br />
          Get Your <span className="text-[#16A34A]">Dream Job</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed animate-fadeIn animation-delay-200">
          Discover life-changing career opportunities in your chosen field and get hired faster.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 animate-fadeIn animation-delay-400">
          {!user ? (
            <>
              <Link to="/login">
                <Button className="h-14 px-8 rounded-full bg-[#16A34A] hover:bg-green-700 text-white font-semibold text-lg shadow-lg hover:shadow-green-500/25 transition-all transform hover:-translate-y-1">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="h-14 px-8 rounded-full border-2 border-gray-200 hover:border-[#16A34A] text-gray-700 hover:text-[#16A34A] hover:bg-white font-semibold text-lg transition-all">
                  Find Talent <Users className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </>
          ) : (
            <Link to="/jobs">
              <Button className="h-14 px-8 rounded-full bg-[#16A34A] hover:bg-green-700 text-white font-semibold text-lg shadow-lg hover:shadow-green-500/25 transition-all transform hover:-translate-y-1">
                Browse Jobs <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                 @keyframes slideUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.8s ease-out forwards;
                }
                .animate-slideUp {
                     animation: slideUp 0.8s ease-out forwards;
                }
                .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
                .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
            `}</style>
    </section>
  );
};

export default Header;
