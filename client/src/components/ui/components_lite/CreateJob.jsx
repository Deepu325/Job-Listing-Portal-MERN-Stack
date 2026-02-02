import React, { useState, useEffect } from 'react';
import { Button } from '../button';
import { Label } from '../label';
import { Input } from '../input';
import { Briefcase, MapPin, DollarSign, FileText, ArrowLeft, Loader2, Tag } from 'lucide-react';
import api from '../../../utils/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const CreateJob = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        jobType: 'Full-time',
        salaryMin: '',
        salaryMax: '',
        currency: 'USD',
        skills: ''
    });

    useEffect(() => {
        const checkProfile = async () => {
            try {
                // We check if the employer has a profile, otherwise backend will error on job creation
                await api.get('/api/v1/profile/employer');
            } catch (error) {
                if (error.response?.status === 404) {
                    toast.error('Please complete your company profile before posting a job');
                    navigate('/create-employer-profile');
                }
            }
        };
        checkProfile();
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title || !formData.description || !formData.location) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            setLoading(true);

            // Prepare job data
            const jobData = {
                title: formData.title,
                description: formData.description,
                location: formData.location,
                jobType: formData.jobType,
                salary: {
                    min: Number(formData.salaryMin) || 0,
                    max: Number(formData.salaryMax) || 0,
                    currency: formData.currency
                },
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
            };

            await api.post('/api/v1/jobs', jobData);
            toast.success('Job posted successfully!');
            navigate('/admin/dashboard');
        } catch (error) {
            console.error('Failed to create job', error);
            toast.error(error.response?.data?.message || 'Failed to create job');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-4 sm:px-6 font-outfit">
            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <button
                                onClick={() => navigate('/admin/dashboard')}
                                className="flex items-center gap-2 text-gray-500 hover:text-[#16A34A] transition-colors mb-6 font-medium"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Dashboard
                            </button>
                            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Post a New <span className="text-[#16A34A]">Opportunity</span></h1>
                            <p className="text-gray-500 mt-2 text-lg">Create a standout job posting to attract top talent.</p>
                        </div>

                        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 space-y-8">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Job Title */}
                                <div className="space-y-2">
                                    <Label htmlFor="title" className="text-base font-semibold text-gray-900">Job Title</Label>
                                    <Input
                                        type="text"
                                        id="title"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g., Senior Product Designer"
                                        className="rounded-xl border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] h-12 text-lg bg-gray-50/50"
                                        required
                                    />
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <Label htmlFor="description" className="text-base font-semibold text-gray-900">Description</Label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Tell potential candidates about the role, responsibilities, and what makes your company unique..."
                                        className="w-full min-h-[200px] p-4 rounded-xl border border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] focus:outline-none bg-gray-50/50 resize-y font-sans transition-all"
                                        required
                                    />
                                </div>

                                {/* Location & Type Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="location" className="text-base font-semibold text-gray-900">Location</Label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                            <Input
                                                type="text"
                                                id="location"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                placeholder="e.g., Remote, New York"
                                                className="pl-10 rounded-xl border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] h-12 bg-gray-50/50"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="jobType" className="text-base font-semibold text-gray-900">Job Type</Label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                            <select
                                                id="jobType"
                                                name="jobType"
                                                value={formData.jobType}
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 h-12 rounded-xl border border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] bg-gray-50/50 appearance-none outline-none cursor-pointer"
                                                required
                                            >
                                                <option value="Full-time">Full-time</option>
                                                <option value="Part-time">Part-time</option>
                                                <option value="Contract">Contract</option>
                                                <option value="Freelance">Freelance</option>
                                                <option value="Internship">Internship</option>
                                                <option value="Remote">Remote</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Salary Section */}
                                <div className="space-y-4 pt-2">
                                    <Label className="text-base font-semibold text-gray-900">Salary Range (Annual)</Label>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="col-span-1">
                                            <select
                                                name="currency"
                                                value={formData.currency}
                                                onChange={handleChange}
                                                className="w-full h-12 px-3 rounded-xl border border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] bg-gray-50/50 outline-none"
                                            >
                                                <option value="USD">USD ($)</option>
                                                <option value="EUR">EUR (€)</option>
                                                <option value="GBP">GBP (£)</option>
                                                <option value="INR">INR (₹)</option>
                                            </select>
                                        </div>
                                        <div className="col-span-2 grid grid-cols-2 gap-4">
                                            <Input
                                                type="number"
                                                name="salaryMin"
                                                value={formData.salaryMin}
                                                onChange={handleChange}
                                                placeholder="Min"
                                                className="rounded-xl border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] h-12 bg-gray-50/50"
                                            />
                                            <Input
                                                type="number"
                                                name="salaryMax"
                                                value={formData.salaryMax}
                                                onChange={handleChange}
                                                placeholder="Max"
                                                className="rounded-xl border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] h-12 bg-gray-50/50"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="space-y-2">
                                    <Label htmlFor="skills" className="text-base font-semibold text-gray-900">Required Skills</Label>
                                    <div className="relative">
                                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <Input
                                            type="text"
                                            id="skills"
                                            name="skills"
                                            value={formData.skills}
                                            onChange={handleChange}
                                            placeholder="e.g., React, Node.js (Comma separated)"
                                            className="pl-10 rounded-xl border-gray-200 focus:border-[#16A34A] focus:ring-[#16A34A] h-12 bg-gray-50/50"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-4 pt-4">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => navigate('/admin/dashboard')}
                                        className="h-12 px-8 rounded-xl border-gray-200 hover:bg-gray-50 hover:text-gray-900 font-medium"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 h-12 rounded-xl bg-[#16A34A] hover:bg-green-700 text-white font-bold shadow-lg shadow-green-500/30 transition-all hover:-translate-y-0.5"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="animate-spin mr-2 h-5 w-5" />
                                                Publishing...
                                            </>
                                        ) : (
                                            'Publish Job Opportunity'
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="hidden md:block">
                        <div className="sticky top-28 space-y-4">
                            <h3 className="text-lg font-bold text-gray-900 px-1">Live Preview</h3>
                            {/* Card Preview */}
                            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-xl shadow-green-500/5 relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-2 h-full bg-[#16A34A]"></div>
                                <div className="flex items-start justify-between mb-4 pl-4">
                                    <div>
                                        <h2 className="font-bold text-xl text-gray-900 line-clamp-1">{formData.title || 'Job Title'}</h2>
                                        <p className="text-sm font-medium text-gray-500 mt-1">Company Name</p>
                                    </div>
                                    <span className="bg-green-100 text-[#16A34A] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                        {formData.jobType || 'Type'}
                                    </span>
                                </div>

                                <div className="pl-4 space-y-3 mb-6">
                                    <p className="text-sm text-gray-600 line-clamp-3">
                                        {formData.description || 'Job description will appear here...'}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
                                            <MapPin className="w-3.5 h-3.5 text-[#16A34A]" />
                                            {formData.location || 'Location'}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100">
                                            <DollarSign className="w-3.5 h-3.5 text-[#16A34A]" />
                                            {formData.salaryMin ? `${formData.salaryMin} - ${formData.salaryMax}` : 'Salary'}
                                        </div>
                                    </div>
                                </div>
                                <div className="pl-4 pt-4 border-t border-gray-50">
                                    <Button className="w-full rounded-xl bg-gray-900 text-white hover:bg-gray-800 h-10 text-sm font-semibold">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100 text-sm text-blue-800">
                                <p className="font-semibold flex items-center gap-2 mb-1">
                                    <Tag className="w-4 h-4" /> Pro Tip
                                </p>
                                Detailed descriptions and clear salary ranges increase application rates by 30%.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateJob;
