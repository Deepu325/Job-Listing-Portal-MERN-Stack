import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../../utils/api';
import { MapPin, Globe, Mail, Phone, Building2, Briefcase, ExternalLink, Loader2 } from 'lucide-react';
import { Button } from '../button';
import { Badge } from '../badge';
import { formatSalary, ensureAbsoluteUrl } from '../../../utils/format';

const CompanyProfile = () => {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCompanyData = async () => {
            try {
                const res = await api.get(`/api/v1/profile/employer/public/${id}`);
                setProfile(res.data.profile);
                setJobs(res.data.jobs || []);
            } catch (err) {
                console.error("Failed to fetch company profile", err);
                setError("Failed to load company information.");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchCompanyData();
    }, [id]);

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-green-600" /></div>;
    if (error) return <div className="h-screen flex items-center justify-center text-red-500 font-bold">{error}</div>;
    if (!profile) return <div className="h-screen flex items-center justify-center text-gray-500">Company not found.</div>;

    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-20 font-outfit">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">

                <Link to="/browse" className="inline-flex items-center text-gray-500 hover:text-green-600 mb-6 transition-colors font-medium">
                    ← Back to Browse
                </Link>

                {/* Header Section */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-green-50 to-blue-50"></div>

                    <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 pt-12">
                        <div className="w-32 h-32 rounded-2xl bg-white shadow-lg p-2 flex items-center justify-center border border-gray-100">
                            {profile.logo ? (
                                <img
                                    src={profile.logo.startsWith('http') ? profile.logo : `http://localhost:4000/${profile.logo}`}
                                    alt={profile.companyName}
                                    className="w-full h-full object-contain rounded-xl"
                                />
                            ) : (
                                <Building2 className="w-16 h-16 text-gray-300" />
                            )}
                        </div>

                        <div className="text-center md:text-left flex-1">
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{profile.companyName}</h1>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-500 text-sm">
                                {profile.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {profile.location}</span>}
                                {profile.industry && <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {profile.industry}</span>}
                                {profile.website && (
                                    <a href={ensureAbsoluteUrl(profile.website)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                                        <Globe className="w-4 h-4" /> Website
                                    </a>
                                )}
                            </div>
                        </div>

                        {profile.companyEmail && (
                            <a href={`mailto:${profile.companyEmail}`}>
                                <Button className="bg-[#16A34A] hover:bg-green-700 text-white rounded-full px-6">
                                    <Mail className="w-4 h-4 mr-2" /> Contact
                                </Button>
                            </a>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: About */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-green-600" /> About Us
                            </h2>
                            <div className="prose text-gray-600 leading-relaxed whitespace-pre-line">
                                {profile.companyDescription || "No description provided."}
                            </div>
                        </div>

                        {/* Active Jobs Section */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-green-600" /> Open Positions ({jobs.length})
                            </h2>

                            {jobs.length === 0 ? (
                                <p className="text-gray-500 italic">No open positions at the moment.</p>
                            ) : (
                                <div className="space-y-4">
                                    {jobs.map(job => (
                                        <div key={job._id} className="group p-5 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 group-hover:text-green-600 transition-colors">
                                                    <Link to={`/description/${job._id}`}>{job.title}</Link>
                                                </h3>
                                                <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                                                    <span>{job.jobType}</span>
                                                    <span>•</span>
                                                    <span>{formatSalary(job.salary)}</span>
                                                    <span>•</span>
                                                    <span>{job.location}</span>
                                                </div>
                                            </div>
                                            <Link to={`/description/${job._id}`}>
                                                <Button variant="outline" className="rounded-full border-gray-200 group-hover:bg-green-50 group-hover:text-green-700 group-hover:border-green-200">
                                                    View Job <ExternalLink className="w-4 h-4 ml-2" />
                                                </Button>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-gray-900 mb-4">Contact Information</h3>
                            <div className="space-y-4 text-sm">
                                {profile.companyEmail && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs">Email</p>
                                            <p className="font-medium text-gray-900">{profile.companyEmail}</p>
                                        </div>
                                    </div>
                                )}
                                {profile.contactPhone && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs">Phone</p>
                                            <p className="font-medium text-gray-900">{profile.contactPhone}</p>
                                        </div>
                                    </div>
                                )}
                                {profile.website && (
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                            <Globe className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs">Website</p>
                                            <a href={profile.website} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 hover:underline truncate block max-w-[200px]">
                                                {profile.website}
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyProfile;
