import React, { useContext } from 'react'
import { AuthContext } from '../../../context/AuthContext'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'
import { Button } from '../button'
import { Avatar, AvatarImage } from '../avatar'
import { User, LogOut } from 'lucide-react'


const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? "text-[#16A34A] font-bold" : "text-gray-600 hover:text-[#16A34A] transition-colors";

    const handleLogout = () => {
        logout();
        navigate('/');
    }

    return (
        <>
            {/* Navbar */}
            <div className="fixed top-5 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 bg-emerald-50/80 backdrop-blur-lg border border-emerald-100/50 shadow-xl rounded-3xl transition-all duration-300">
                <div className='flex items-center justify-between h-16 px-6'>
                    <div>
                        <Link to={user?.role === 'Employer' ? "/admin/dashboard" : "/"}>
                            <h1 className="text-3xl font-bold font-outfit tracking-tighter cursor-pointer">
                                Elevate<span className="text-[#16A34A] font-extrabold">.</span>
                            </h1>
                        </Link>
                    </div>
                    <div className='flex item-center gap-10'>
                        <ul className="hidden md:flex font-medium items-center gap-7">
                            {(!user || user.role !== 'Employer') ? (
                                <>
                                    <li><Link to="/" className={isActive('/')}>Home</Link></li>
                                    <li><Link to="/jobs" className={isActive('/jobs')}>Find Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/admin/dashboard" className="text-gray-600 hover:text-[#16A34A] transition-colors font-medium">Dashboard</Link></li>
                                    <li>
                                        <Link to="/create-job">
                                            <Button className="bg-[#16A34A] hover:bg-green-700 text-white rounded-full px-6 h-10 font-bold shadow-md shadow-green-500/20 transition-all hover:scale-105">
                                                Post a Job
                                            </Button>
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                        {
                            !user ? (
                                <div className='flex items-center gap-2'>
                                    <Link to={"/login"}>
                                        <Button variant="outline" className="rounded-xl border-gray-200 hover:border-[#16A34A] hover:bg-green-50 hover:text-[#16A34A] transition-all duration-300 transform hover:scale-105 hover:shadow-md">
                                            Login
                                        </Button>
                                    </Link>
                                    <Link to={"/register"}>
                                        <Button className="rounded-xl bg-gradient-to-r from-[#16A34A] to-lime-600 hover:from-green-700 hover:to-lime-700 text-white shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5">
                                            Register
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Avatar className='cursor-pointer ring-2 ring-transparent hover:ring-[#16A34A] transition-all'>
                                            <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="@shadcn" />
                                        </Avatar>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80 rounded-2xl">
                                        <div className='flex items-center gap-4 space-y-2'>
                                            <Avatar className='cursor-pointer'>
                                                <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="@shadcn" />
                                            </Avatar>
                                            <div>
                                                <h3 className='font-medium'>{user?.fullname || user?.name}</h3>
                                                <p className='text-sm text-muted-foreground'>{user?.email}</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-col mt-2'>
                                            <div className='flex w-fit items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded-xl w-full transition-colors'>
                                                <User className='w-4 h-4' />
                                                <Link to={"/profile"} className="w-full">Profile</Link>
                                            </div>
                                            <div className='flex w-fit items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded-xl w-full transition-colors text-red-600' onClick={handleLogout}>
                                                <LogOut className='w-4 h-4' />
                                                <span>Logout</span>
                                            </div>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            )
                        }
                    </div>
                </div>
            </div>
            {/* Spacer to prevent content overlap - increased height for the top margin */}
            <div className="h-24"></div>
        </>
    )
}

export default Navbar
