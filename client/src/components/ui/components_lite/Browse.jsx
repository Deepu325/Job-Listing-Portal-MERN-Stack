import React, { useState, useEffect, useContext } from 'react';
import { Button } from '../button';
import { Search, MapPin, Briefcase, Building2, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { JobContext } from '../../../context/JobContext';
import { AuthContext } from '../../../context/AuthContext';
import { formatSalary } from '../../../utils/format';

const Browse = () => {
    const { user } = useContext(AuthContext);
    const { jobs, loading, fetchJobs } = useContext(JobContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [titleSuggestions, setTitleSuggestions] = useState([]);
    const [showTitleSuggestions, setShowTitleSuggestions] = useState(false);

    const POPULAR_TITLES = [
        "Frontend Developer", "Backend Developer", "Full Stack Developer", "Software Engineer",
        "Product Manager", "UI/UX Designer", "Data Scientist", "DevOps Engineer",
        "Project Manager", "Marketing Manager", "Sales Representative", "HR Manager",
        "Business Analyst", "Content Writer", "Graphic Designer", "Mobile App Developer"
    ];

    const POPULAR_LOCATIONS = [
        "Remote", "New York, USA", "San Francisco, CA", "London, UK", "Berlin, Germany",
        "Mumbai, India", "Bangalore, India", "Delhi NCR, India", "Hyderabad, India",
        "Pune, India", "Chennai, India", "Toronto, Canada", "Sydney, Australia",
        "Singapore", "Dubai, UAE"
    ];

    useEffect(() => {
        // Ensure jobs are loaded on mount
        fetchJobs();
    }, []);

    const handleSearch = () => {
        const params = {};
        if (searchTerm) params.keyword = searchTerm;
        if (locationFilter) params.location = locationFilter;
        fetchJobs(params);
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 pb-20 font-outfit">
            <div className="max-w-7xl mx-auto space-y-10">

                {/* Header & Search Section */}
                <div className="space-y-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-[#16A34A] font-medium animate-fadeIn">
                                <Sparkles className="w-4 h-4" />
                                <span className="text-sm tracking-wide uppercase">Discover your potential</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight animate-slideUp">
                                Find Your Next <span className="text-[#16A34A]">Opportunity</span>
                            </h1>
                        </div>
                        {user?.role === 'Employer' && (
                            <Link to="/create-job">
                                <Button className="bg-[#16A34A] hover:bg-green-700 text-white rounded-full px-6 py-2.5 font-semibold shadow-lg hover:shadow-green-500/20 transition-all">
                                    Post a Job
                                </Button>
                            </Link>
                        )}
                    </div>

                    {/* Floating Search Bar */}
                    <div className="bg-white p-2 rounded-full shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col md:flex-row gap-2 max-w-4xl animate-fadeIn animation-delay-200 focus-within:ring-2 ring-green-100 transition-all">
                        <div className="flex-1 flex items-center px-4 relative group">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-[#16A34A] transition-colors" />
                            <input
                                type="text"
                                placeholder="Job title, keywords, or company..."
                                value={searchTerm}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setSearchTerm(value);
                                    if (value.length > 0) {
                                        const filtered = POPULAR_TITLES.filter(title =>
                                            title.toLowerCase().includes(value.toLowerCase())
                                        );
                                        setTitleSuggestions(filtered);
                                        setShowTitleSuggestions(true);
                                    } else {
                                        setShowTitleSuggestions(false);
                                    }
                                }}
                                onFocus={() => searchTerm.length > 0 && setShowTitleSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowTitleSuggestions(false), 200)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full h-12 px-3 outline-none text-gray-700 placeholder:text-gray-400 font-medium bg-transparent"
                            />
                            {/* Autocomplete Dropdown */}
                            {showTitleSuggestions && titleSuggestions.length > 0 && (
                                <div className="absolute top-14 left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fadeIn">
                                    <ul className="py-2">
                                        {titleSuggestions.map((title) => (
                                            <li
                                                key={title}
                                                onClick={() => {
                                                    setSearchTerm(title);
                                                    setShowTitleSuggestions(false);
                                                }}
                                                className="px-4 py-2 hover:bg-green-50 text-gray-700 hover:text-green-700 cursor-pointer text-sm font-medium transition-colors flex items-center gap-2"
                                            >
                                                <Search className="h-3.5 w-3.5 opacity-50" />
                                                {title}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                        <div className="hidden md:block w-px h-8 bg-gray-200 self-center"></div>
                        <div className="flex-1 flex items-center px-4 relative group">
                            <MapPin className="h-5 w-5 text-gray-400 group-focus-within:text-[#16A34A] transition-colors" />
                            <input
                                type="text"
                                placeholder="Location or Remote"
                                value={locationFilter}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setLocationFilter(value);
                                    if (value.length > 0) {
                                        const filtered = POPULAR_LOCATIONS.filter(loc =>
                                            loc.toLowerCase().includes(value.toLowerCase())
                                        );
                                        setSuggestions(filtered);
                                        setShowSuggestions(true);
                                    } else {
                                        setShowSuggestions(false);
                                    }
                                }}
                                onFocus={() => locationFilter.length > 0 && setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay to allow click
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full h-12 px-3 outline-none text-gray-700 placeholder:text-gray-400 font-medium bg-transparent"
                            />
                            {/* Autocomplete Dropdown */}
                            {showSuggestions && suggestions.length > 0 && (
                                <div className="absolute top-14 left-0 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fadeIn">
                                    <ul className="py-2">
                                        {suggestions.map((loc) => (
                                            <li
                                                key={loc}
                                                onClick={() => {
                                                    setLocationFilter(loc);
                                                    setShowSuggestions(false);
                                                }}
                                                className="px-4 py-2 hover:bg-green-50 text-gray-700 hover:text-green-700 cursor-pointer text-sm font-medium transition-colors flex items-center gap-2"
                                            >
                                                <MapPin className="h-3.5 w-3.5 opacity-50" />
                                                {loc}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                        <Button
                            onClick={handleSearch}
                            className="bg-[#16A34A] hover:bg-green-700 text-white rounded-full px-8 h-12 font-bold shadow-md transition-transform hover:scale-[1.02]"
                        >
                            Search
                        </Button>
                    </div>
                </div>

                {/* Filters / Count */}
                <div className="flex items-center justify-between text-sm text-gray-500 font-medium px-2">
                    <p>Showing <span className="text-gray-900 font-bold">{jobs.length}</span> jobs</p>
                    {(searchTerm || locationFilter) && (
                        <button onClick={() => { setSearchTerm(''); setLocationFilter(''); fetchJobs(); }} className="text-[#16A34A] hover:underline">
                            Clear filters
                        </button>
                    )}
                </div>

                {/* Job Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="h-10 w-10 animate-spin text-[#16A34A]" />
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100/50 shadow-sm">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="h-6 w-6 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">No jobs found</h3>
                        <p className="text-gray-500">Try adjusting your search filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map((job) => (
                            <div
                                key={job._id}
                                className="group bg-white rounded-3xl p-5 border border-transparent hover:border-green-100 shadow-sm hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between h-full"
                            >
                                <div className="space-y-4">
                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-[#16A34A] font-bold text-xl shrink-0">
                                            {/* Fallback logo logic if no image */}
                                            {(job.company?.name || "C").charAt(0)}
                                        </div>
                                        <div className="space-y-1">
                                            <span className="inline-block px-2.5 py-1 rounded-full bg-gray-50 text-xs font-semibold text-gray-500 border border-gray-100">
                                                {job.jobType}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#16A34A] transition-colors line-clamp-1">
                                            {job.title}
                                        </h2>
                                        <p className="text-sm text-gray-500 font-medium mt-1">
                                            {job.company?.name || job.company} • {job.location}
                                        </p>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed h-10">
                                        {job.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-600">
                                        <span className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100">{job.experienceLevel || "Mid Level"}</span>
                                        <span className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100 text-[#16A34A] bg-green-50/50 border-green-100">
                                            {formatSalary(job.salary)}
                                        </span>
                                    </div>
                                </div>

                                {/* Footer Action */}
                                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-xs text-gray-400 font-medium">Posted recently</span>
                                    <Link to={`/description/${job._id}`}>
                                        <Button variant="ghost" className="h-8 px-4 rounded-full text-sm font-bold text-[#16A34A] hover:bg-green-50 hover:text-green-700">
                                            Details
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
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
                    animation: fadeIn 0.6s ease-out forwards;
                }
                 .animate-slideUp {
                    animation: slideUp 0.6s ease-out forwards;
                }
                .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
            `}</style>
        </div>
    );
};

export default Browse;
