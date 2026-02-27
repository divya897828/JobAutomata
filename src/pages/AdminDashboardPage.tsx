import { useState } from "react";
import { LogOut, Menu, X, Plus, Edit2, Trash2, ExternalLink, Save, XCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

interface Job {
  id: number;
  company: string;
  title: string;
  type: string;
  location: string;
  education: string;
  url: string;
  postedDate: string;
}

const jobTypes = [
  "Software",
  "Data & Analytics",
  "Mechanical Engineer",
  "Automotive Engineer",
  "Machine Learning",
  "DevOps",
  "Networking",
  "Accounting",
  "Marketing",
  "Healthcare",
  "Project Management",
  "Electrical Engineer",
];

const locations = [
  "California",
  "Washington",
  "New York",
  "Texas",
  "Michigan",
  "Minnesota",
  "Florida",
  "Illinois",
  "Massachusetts",
  "Colorado",
];

const educationLevels = [
  "Associate's",
  "Bachelor's",
  "Master's",
  "PhD",
];

interface AdminDashboardPageProps {
  onLogout?: () => void;
  userName?: string;
}

export function AdminDashboardPage({ onLogout, userName = "Admin" }: AdminDashboardPageProps) {
  const [jobs, setJobs] = useState<Job[]>([
    { id: 1, company: "Google", title: "Senior Software Engineer", type: "Software", location: "California", education: "Bachelor's", url: "https://careers.google.com", postedDate: "2024-02-07" },
    { id: 2, company: "Microsoft", title: "Data Scientist", type: "Data & Analytics", location: "Washington", education: "Master's", url: "https://careers.microsoft.com", postedDate: "2024-02-07" },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    company: "",
    title: "",
    type: "",
    location: "",
    education: "",
    url: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.company.trim()) newErrors.company = "Company name is required";
    if (!formData.title.trim()) newErrors.title = "Job title is required";
    if (!formData.type) newErrors.type = "Job type is required";
    if (!formData.location) newErrors.location = "Location is required";
    if (!formData.education) newErrors.education = "Education level is required";
    if (!formData.url.trim()) {
      newErrors.url = "Job URL is required";
    } else if (!formData.url.startsWith("http://") && !formData.url.startsWith("https://")) {
      newErrors.url = "URL must start with http:// or https://";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (editingJob) {
      // Update existing job
      setJobs(jobs.map(job => 
        job.id === editingJob.id 
          ? { ...formData, id: job.id, postedDate: job.postedDate }
          : job
      ));
      setEditingJob(null);
    } else {
      // Add new job
      const newJob: Job = {
        ...formData,
        id: Math.max(0, ...jobs.map(j => j.id)) + 1,
        postedDate: new Date().toISOString().split('T')[0],
      };
      setJobs([newJob, ...jobs]);
    }

    // Reset form
    setFormData({
      company: "",
      title: "",
      type: "",
      location: "",
      education: "",
      url: "",
    });
    setShowAddForm(false);
    setErrors({});
  };

  const handleEdit = (job: Job) => {
    setFormData({
      company: job.company,
      title: job.title,
      type: job.type,
      location: job.location,
      education: job.education,
      url: job.url,
    });
    setEditingJob(job);
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      setJobs(jobs.filter(job => job.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({
      company: "",
      title: "",
      type: "",
      location: "",
      education: "",
      url: "",
    });
    setEditingJob(null);
    setShowAddForm(false);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-b border-slate-700 sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent">
                JobAutometa
              </div>
              <span className="px-3 py-1 bg-sky-500/20 text-sky-300 text-xs font-semibold rounded-full border border-sky-400/30">
                ADMIN PANEL
              </span>
            </div>
          </div>

          {/* User Info & Logout */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                {userName[0].toUpperCase()}
              </div>
              <span className="text-white font-medium">{userName}</span>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 rounded-full bg-white/5"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Job Management Dashboard
            </h1>
            <p className="text-slate-600">
              Add, edit, and manage sponsored visa job postings
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm mb-1">Total Jobs</p>
                  <p className="text-3xl font-bold text-slate-900">{jobs.length}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Plus className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm mb-1">Posted Today</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {jobs.filter(j => j.postedDate === new Date().toISOString().split('T')[0]).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Save className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm mb-1">Companies</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {new Set(jobs.map(j => j.company)).size}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Add New Job Button */}
          {!showAddForm && (
            <div className="mb-6">
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white rounded-full px-6 py-6 font-semibold shadow-md"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add New Job
              </Button>
            </div>
          )}

          {/* Add/Edit Job Form */}
          {showAddForm && (
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  {editingJob ? "Edit Job" : "Add New Job"}
                </h2>
                <button
                  onClick={handleCancel}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-slate-600" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Company Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Company Name *
                    </label>
                    <Input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g., Google"
                      className={`w-full ${errors.company ? 'border-red-500' : ''}`}
                    />
                    {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                  </div>

                  {/* Job Title */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Job Title *
                    </label>
                    <Input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Senior Software Engineer"
                      className={`w-full ${errors.title ? 'border-red-500' : ''}`}
                    />
                    {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                  </div>

                  {/* Job Type */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Job Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                        errors.type ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select Job Type</option>
                      {jobTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Location *
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                        errors.location ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select Location</option>
                      {locations.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                    {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                  </div>

                  {/* Education Level */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Education Level *
                    </label>
                    <select
                      value={formData.education}
                      onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                        errors.education ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select Education Level</option>
                      {educationLevels.map((edu) => (
                        <option key={edu} value={edu}>
                          {edu}
                        </option>
                      ))}
                    </select>
                    {errors.education && <p className="text-red-500 text-xs mt-1">{errors.education}</p>}
                  </div>

                  {/* Job URL */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Job URL *
                    </label>
                    <Input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      placeholder="https://company.com/careers/job-id"
                      className={`w-full ${errors.url ? 'border-red-500' : ''}`}
                    />
                    {errors.url && <p className="text-red-500 text-xs mt-1">{errors.url}</p>}
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex items-center gap-4 pt-4">
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white rounded-full px-8 py-3 font-semibold"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {editingJob ? "Update Job" : "Save Job"}
                  </Button>
                  <Button
                    type="button"
                    onClick={handleCancel}
                    variant="outline"
                    className="border-slate-300 text-slate-700 hover:bg-slate-100 rounded-full px-8 py-3"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Jobs List */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900">All Posted Jobs ({jobs.length})</h2>
            </div>

            {jobs.length === 0 ? (
              <div className="p-12 text-center">
                <Plus className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No jobs posted yet</h3>
                <p className="text-slate-600">Click "Add New Job" to get started</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Company</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Job Title</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Education</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Posted</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                              {job.company[0]}
                            </div>
                            <span className="font-semibold text-slate-900">{job.company}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-700">{job.title}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                            {job.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-700">{job.location}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                            {job.education}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-600 text-sm">{job.postedDate}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => window.open(job.url, "_blank")}
                              className="p-2 hover:bg-sky-100 rounded-lg transition-colors group"
                              title="View Job"
                            >
                              <ExternalLink className="w-4 h-4 text-sky-600" />
                            </button>
                            <button
                              onClick={() => handleEdit(job)}
                              className="p-2 hover:bg-blue-100 rounded-lg transition-colors group"
                              title="Edit Job"
                            >
                              <Edit2 className="w-4 h-4 text-blue-600" />
                            </button>
                            <button
                              onClick={() => handleDelete(job.id)}
                              className="p-2 hover:bg-red-100 rounded-lg transition-colors group"
                              title="Delete Job"
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
