import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { JobContext } from '../../../context/JobContext';
import { Button } from '../button';
import { Plus, Briefcase, Users, Eye, TrendingUp, MoreHorizontal, ArrowRight, ArrowLeft, FileText, CheckCircle, XCircle, Clock } from 'lucide-react'; // Added icons
import { Link } from 'react-router-dom';
import api from '../../../utils/api';
import { toast } from 'sonner';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';

const StatCard = ({ title, value, icon: Icon, trend, colorClass = "bg-green-50 text-green-700" }) => (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
            </div>
            <div className={`p-3 rounded-2xl ${colorClass}`}>
                <Icon className="w-6 h-6" />
            </div>
        </div>
        {trend && (
            <div className="flex items-center gap-1 mt-4 text-xs font-medium text-green-600">
                <TrendingUp className="w-3 h-3" />
                <span>{trend} this month</span>
            </div>
        )}
    </div>
);

const EmployerDashboard = () => {
    const { user } = useContext(AuthContext);
    const { jobs, fetchJobs } = useContext(JobContext);
    const [selectedJob, setSelectedJob] = useState(null); // ID of job selected to view applicants
    const [applications, setApplications] = useState([]);
    const [isLoadingApp, setIsLoadingApp] = useState(false);

    const [allApplications, setAllApplications] = useState([]);
    const [stats, setStats] = useState({ totalApplicants: 0, activeJobs: 0 });

    const myJobs = jobs;

    useEffect(() => {
        fetchJobs();
        fetchAllApplications();
    }, []);

    const fetchAllApplications = async () => {
        try {
            const res = await api.get('/api/v1/applications/employer');
            setAllApplications(res.data);
            setStats({
                totalApplicants: res.data.length,
                activeJobs: myJobs.length
            });
        } catch (error) {
            console.error("Failed to fetch all applications", error);
        }
    };

    // Update stats when jobs change
    useEffect(() => {
        setStats(prev => ({ ...prev, activeJobs: myJobs.length }));
    }, [jobs, myJobs.length]);


    // Filter applications when a job is selected OR just filter from local state
    useEffect(() => {
        if (selectedJob) {
            const jobApps = allApplications.filter(app => app.job._id.toString() === selectedJob._id.toString());
            setApplications(jobApps);
        }
    }, [selectedJob, allApplications]);

    const handleStatusUpdate = async (appId, newStatus) => {
        try {
            await api.put(`/api/v1/applications/${appId}/status`, { status: newStatus });
            setAllApplications(prev => prev.map(app =>
                app._id === appId ? { ...app, status: newStatus } : app
            ));
            setApplications(prev => prev.map(app =>
                app._id === appId ? { ...app, status: newStatus } : app
            ));
            toast.success(`Status updated to ${newStatus}`);
        } catch (error) {
            toast.error("Failed to update status");
        }
    }

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'accepted': return 'bg-green-100 text-green-700 border-green-200';
            case 'rejected': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-yellow-50 text-yellow-700 border-yellow-100';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-4 sm:px-6 font-outfit">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                            {selectedJob ? (
                                <div className="flex items-center gap-3">
                                    <Button variant="ghost" onClick={() => setSelectedJob(null)} className="p-0 h-auto hover:bg-transparent text-gray-400 hover:text-gray-900">
                                        <ArrowLeft className="w-8 h-8" />
                                    </Button>
                                    <span>Applicants for <span className="text-[#16A34A]">{selectedJob.title}</span></span>
                                </div>
                            ) : (
                                <>Welcome back, <span className="text-[#16A34A]">{user?.fullname || 'Employer'}</span></>
                            )}
                        </h1>
                        {!selectedJob && <p className="text-gray-500 mt-2 text-lg">Here's what's happening with your job postings today.</p>}
                    </div>
                    {!selectedJob && (
                        <Link to="/create-job">
                            <Button className="bg-[#16A34A] hover:bg-green-700 text-white rounded-full px-8 py-6 font-bold shadow-lg shadow-green-200 transition-all hover:scale-105 flex items-center gap-2">
                                <Plus className="w-5 h-5" /> Post New Job
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Main Content Area */}
                {!selectedJob ? (
                    <>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard title="Active Jobs" value={myJobs.length} icon={Briefcase} trend={null} colorClass="bg-blue-50 text-blue-600" />
                            <StatCard title="Total Applicants" value={stats.totalApplicants} icon={Users} trend={null} colorClass="bg-purple-50 text-purple-600" />
                        </div>

                        {/* Recent Jobs Table */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-gray-900">Recent Job Postings</h2>
                                <Link to="/jobs" className="text-[#16A34A] font-bold hover:underline flex items-center gap-1">View All <ArrowRight className="w-4 h-4" /></Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50/50 text-gray-500 font-medium text-sm">
                                        <tr>
                                            <th className="px-8 py-4">Job Title</th>
                                            <th className="px-8 py-4">Status</th>
                                            <th className="px-8 py-4">Applicants</th>
                                            <th className="px-8 py-4">Posted Date</th>
                                            <th className="px-8 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {myJobs.slice(0, 5).map((job) => {
                                            const appCount = allApplications.filter(app => app.job._id.toString() === job._id.toString()).length;
                                            return (
                                                <tr key={job._id} className="hover:bg-gray-50/50 transition-colors cursor-pointer" onClick={() => setSelectedJob(job)}>
                                                    <td className="px-8 py-5">
                                                        <div className="font-bold text-gray-900">{job.title}</div>
                                                        <div className="text-xs text-gray-400 mt-0.5">{job.jobType} • {job.location}</div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Active</span>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-2">
                                                            <Users className="w-4 h-4 text-gray-400" />
                                                            <span className="font-bold text-gray-700">{appCount} Applicants</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5 text-gray-500 text-sm font-medium">{new Date(job.createdAt).toLocaleDateString()}</td>
                                                    <td className="px-8 py-5 text-right">
                                                        <Button variant="outline" className="rounded-full border-gray-200 hover:border-[#16A34A] hover:text-[#16A34A]" onClick={(e) => { e.stopPropagation(); setSelectedJob(job); }}>
                                                            View Applicants
                                                        </Button>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                ) : (
                    /* Applicants View */
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="p-8 border-b border-gray-50">
                            <h2 className="text-xl font-bold text-gray-900">Candidates ({applications.length})</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50 text-gray-500 font-medium text-sm">
                                    <tr>
                                        <th className="px-8 py-4">Candidate</th>
                                        <th className="px-8 py-4">Applied Date</th>
                                        <th className="px-8 py-4">Resume</th>
                                        <th className="px-8 py-4">Status</th>
                                        <th className="px-8 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {isLoadingApp ? (
                                        <tr><td colSpan="5" className="px-8 py-12 text-center text-gray-400">Loading applicants...</td></tr>
                                    ) : applications.length === 0 ? (
                                        <tr><td colSpan="5" className="px-8 py-12 text-center text-gray-400">No applicants yet. Share your job post!</td></tr>
                                    ) : (
                                        applications.map((app) => (
                                            <tr key={app._id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-8 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-lg overflow-hidden">
                                                            {app.applicantProfile?.profilePicture ? (
                                                                <img src={app.applicantProfile.profilePicture} alt="" className="w-full h-full object-cover" />
                                                            ) : (
                                                                app.applicant?.fullname?.charAt(0) || 'C'
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-gray-900">{app.applicant?.fullname || app.applicant?.name || 'Unknown'}</div>
                                                            <div className="text-xs text-gray-500">{app.applicant?.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5 text-gray-500 text-sm font-medium">
                                                    {new Date(app.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-8 py-5">
                                                    {app.applicantProfile?.resume ? (
                                                        <a href={`http://localhost:4000/${app.applicantProfile.resume}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline font-medium">
                                                            <FileText className="w-4 h-4" /> View CV
                                                        </a>
                                                    ) : (
                                                        <span className="text-gray-400 text-sm">No Resume</span>
                                                    )}
                                                </td>
                                                <td className="px-8 py-5">
                                                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(app.status)}`}>
                                                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                    </div>
                                                </td>
                                                <td className="px-8 py-5 text-right">
                                                    <Popover>
                                                        <PopoverTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0 text-gray-400 hover:text-gray-900">
                                                                <MoreHorizontal className="w-5 h-5" />
                                                            </Button>
                                                        </PopoverTrigger>
                                                        <PopoverContent className="w-40 p-2">
                                                            <div className="space-y-1">
                                                                <button onClick={() => handleStatusUpdate(app._id, 'accepted')} className="w-full text-left px-2 py-1.5 text-sm hover:bg-green-50 text-green-700 rounded-md flex items-center gap-2">
                                                                    <CheckCircle className="w-4 h-4" /> Accept
                                                                </button>
                                                                <button onClick={() => handleStatusUpdate(app._id, 'rejected')} className="w-full text-left px-2 py-1.5 text-sm hover:bg-red-50 text-red-700 rounded-md flex items-center gap-2">
                                                                    <XCircle className="w-4 h-4" /> Reject
                                                                </button>
                                                                <button onClick={() => handleStatusUpdate(app._id, 'pending')} className="w-full text-left px-2 py-1.5 text-sm hover:bg-gray-100 text-gray-700 rounded-md flex items-center gap-2">
                                                                    <Clock className="w-4 h-4" /> Pending
                                                                </button>
                                                            </div>
                                                        </PopoverContent>
                                                    </Popover>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployerDashboard;
