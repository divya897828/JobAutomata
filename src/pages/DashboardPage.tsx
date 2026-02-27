import { useState } from "react";
import { Search, ExternalLink, Briefcase, MapPin, Building2, LogOut, Menu, X, ChevronDown, ChevronUp } from "lucide-react";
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

// Mock data - In production, this will come from your backend API
const mockJobs: Job[] = [
  { id: 1, company: "Google", title: "Senior Software Engineer", type: "Software", location: "California", education: "Bachelor's", url: "https://careers.google.com", postedDate: "2024-02-07" },
  { id: 2, company: "Microsoft", title: "Data Scientist", type: "Data & Analytics", location: "Washington", education: "Master's", url: "https://careers.microsoft.com", postedDate: "2024-02-07" },
  { id: 3, company: "Tesla", title: "Mechanical Engineer", type: "Mechanical Engineer", location: "California", education: "Bachelor's", url: "https://www.tesla.com/careers", postedDate: "2024-02-07" },
  { id: 4, company: "Amazon", title: "DevOps Engineer", type: "DevOps", location: "Washington", education: "Bachelor's", url: "https://www.amazon.jobs", postedDate: "2024-02-06" },
  { id: 5, company: "Meta", title: "Machine Learning Engineer", type: "Machine Learning", location: "California", education: "Master's", url: "https://www.metacareers.com", postedDate: "2024-02-06" },
  { id: 6, company: "Apple", title: "Full Stack Developer", type: "Software", location: "California", education: "Bachelor's", url: "https://jobs.apple.com", postedDate: "2024-02-06" },
  { id: 7, company: "Netflix", title: "Network Engineer", type: "Networking", location: "California", education: "Bachelor's", url: "https://jobs.netflix.com", postedDate: "2024-02-05" },
  { id: 8, company: "Salesforce", title: "Marketing Manager", type: "Marketing", location: "California", education: "Bachelor's", url: "https://www.salesforce.com/company/careers", postedDate: "2024-02-05" },
  { id: 9, company: "Deloitte", title: "Senior Accountant", type: "Accounting", location: "New York", education: "Bachelor's", url: "https://www2.deloitte.com/us/en/pages/careers", postedDate: "2024-02-05" },
  { id: 10, company: "Ford", title: "Automotive Engineer", type: "Automotive Engineer", location: "Michigan", education: "Bachelor's", url: "https://corporate.ford.com/careers", postedDate: "2024-02-04" },
  { id: 11, company: "Kaiser Permanente", title: "Registered Nurse", type: "Healthcare", location: "California", education: "Associate's", url: "https://www.kaiserpermanentejobs.org", postedDate: "2024-02-04" },
  { id: 12, company: "IBM", title: "Project Manager", type: "Project Management", location: "Texas", education: "Bachelor's", url: "https://www.ibm.com/careers", postedDate: "2024-02-04" },
  { id: 13, company: "Intel", title: "Electrical Engineer", type: "Electrical Engineer", location: "California", education: "Master's", url: "https://jobs.intel.com", postedDate: "2024-02-03" },
  { id: 14, company: "Oracle", title: "Backend Developer", type: "Software", location: "Texas", education: "Bachelor's", url: "https://www.oracle.com/corporate/careers", postedDate: "2024-02-03" },
  { id: 15, company: "Cisco", title: "Data Analyst", type: "Data & Analytics", location: "California", education: "Bachelor's", url: "https://jobs.cisco.com", postedDate: "2024-02-03" },
  { id: 16, company: "Adobe", title: "Marketing Analyst", type: "Marketing", location: "California", education: "Bachelor's", url: "https://www.adobe.com/careers", postedDate: "2024-02-02" },
  { id: 17, company: "Stripe", title: "Software Engineer", type: "Software", location: "California", education: "Bachelor's", url: "https://stripe.com/jobs", postedDate: "2024-02-02" },
  { id: 18, company: "Uber", title: "Machine Learning Scientist", type: "Machine Learning", location: "California", education: "PhD", url: "https://www.uber.com/careers", postedDate: "2024-02-02" },
  { id: 19, company: "Airbnb", title: "Data Engineer", type: "Data & Analytics", location: "California", education: "Master's", url: "https://careers.airbnb.com", postedDate: "2024-02-01" },
  { id: 20, company: "Snowflake", title: "DevOps Engineer", type: "DevOps", location: "California", education: "Bachelor's", url: "https://www.snowflake.com/careers", postedDate: "2024-02-01" },
  { id: 21, company: "JPMorgan Chase", title: "Financial Analyst", type: "Accounting", location: "New York", education: "Bachelor's", url: "https://careers.jpmorgan.com", postedDate: "2024-01-31" },
  { id: 22, company: "Mayo Clinic", title: "Clinical Nurse", type: "Healthcare", location: "Minnesota", education: "Bachelor's", url: "https://jobs.mayoclinic.org", postedDate: "2024-01-31" },
  { id: 23, company: "GM", title: "Automotive Systems Engineer", type: "Automotive Engineer", location: "Michigan", education: "Master's", url: "https://search-careers.gm.com", postedDate: "2024-01-30" },
  { id: 24, company: "Nvidia", title: "Senior Machine Learning Engineer", type: "Machine Learning", location: "California", education: "Master's", url: "https://www.nvidia.com/en-us/about-nvidia/careers", postedDate: "2024-01-30" },
  { id: 25, company: "Boeing", title: "Electrical Systems Engineer", type: "Electrical Engineer", location: "Washington", education: "Bachelor's", url: "https://jobs.boeing.com", postedDate: "2024-01-29" },
];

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
];

const educationLevels = [
  "Associate's",
  "Bachelor's",
  "Master's",
  "PhD",
];

const datePostedOptions = [
  "Today",
  "Past Week",
];

interface DashboardPageProps {
  onLogout?: () => void;
  userName?: string;
}

export function DashboardPage({ onLogout, userName = "User" }: DashboardPageProps) {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedEducation, setSelectedEducation] = useState<string[]>([]);
  const [selectedDatePosted, setSelectedDatePosted] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Expandable sections state - Closed by default
  const [jobTypeExpanded, setJobTypeExpanded] = useState(false);
  const [locationExpanded, setLocationExpanded] = useState(false);
  const [educationExpanded, setEducationExpanded] = useState(false);
  const [datePostedExpanded, setDatePostedExpanded] = useState(false);

  // Helper function to check if a date matches the filter
  const isDateInRange = (dateString: string, filter: string) => {
    const jobDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (filter === "Today") {
      const jobDateOnly = new Date(jobDate);
      jobDateOnly.setHours(0, 0, 0, 0);
      return jobDateOnly.getTime() === today.getTime();
    } else if (filter === "Past Week") {
      const oneWeekAgo = new Date(today);
      oneWeekAgo.setDate(today.getDate() - 7);
      return jobDate >= oneWeekAgo;
    }
    return true;
  };

  const filteredJobs = mockJobs.filter(job => {
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
    const matchesLocation = selectedLocations.length === 0 || selectedLocations.includes(job.location);
    const matchesEducation = selectedEducation.length === 0 || selectedEducation.includes(job.education);
    const matchesDatePosted = selectedDatePosted.length === 0 || selectedDatePosted.some(filter => isDateInRange(job.postedDate, filter));
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesLocation && matchesEducation && matchesDatePosted && matchesSearch;
  });

  const handleApply = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const toggleFilter = (filterArray: string[], setFilterArray: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    if (filterArray.includes(value)) {
      setFilterArray(filterArray.filter(item => item !== value));
    } else {
      setFilterArray([...filterArray, value]);
    }
  };

  const clearAllFilters = () => {
    setSelectedTypes([]);
    setSelectedLocations([]);
    setSelectedEducation([]);
    setSelectedDatePosted([]);
  };

  const activeFiltersCount = selectedTypes.length + selectedLocations.length + selectedEducation.length + selectedDatePosted.length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-slate-700" />
            </button>
            <div className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              JobAutometa
            </div>
          </div>

          {/* User Info & Logout */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                {userName[0].toUpperCase()}
              </div>
              <span className="text-slate-700 font-medium">{userName}</span>
            </div>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-100 rounded-full"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Filters */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-80 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out flex flex-col`}
        >
          {/* Sidebar Header */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5 text-slate-700" />
              </button>
            </div>
            {activeFiltersCount > 0 && (
              <Button
                onClick={clearAllFilters}
                variant="outline"
                className="w-full border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg text-sm"
              >
                Clear All ({activeFiltersCount})
              </Button>
            )}
          </div>

          {/* Filters Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Job Type Filter Section */}
            <div className="border-b border-slate-200">
              <button
                onClick={() => setJobTypeExpanded(!jobTypeExpanded)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">Job Type</h3>
                  {selectedTypes.length > 0 && (
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                      {selectedTypes.length}
                    </span>
                  )}
                </div>
                {jobTypeExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {jobTypeExpanded && (
                <div className="px-6 pb-4 space-y-2">
                  {jobTypes.map((type) => {
                    const jobCount = mockJobs.filter(j => j.type === type).length;
                    const isSelected = selectedTypes.includes(type);
                    return (
                      <label
                        key={type}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleFilter(selectedTypes, setSelectedTypes, type)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500"
                          />
                          <span className={`text-sm ${isSelected ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                            {type}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">({jobCount})</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Location Filter Section */}
            <div className="border-b border-slate-200">
              <button
                onClick={() => setLocationExpanded(!locationExpanded)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">Location</h3>
                  {selectedLocations.length > 0 && (
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                      {selectedLocations.length}
                    </span>
                  )}
                </div>
                {locationExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {locationExpanded && (
                <div className="px-6 pb-4 space-y-2">
                  {locations.map((location) => {
                    const jobCount = mockJobs.filter(j => j.location === location).length;
                    const isSelected = selectedLocations.includes(location);
                    return (
                      <label
                        key={location}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleFilter(selectedLocations, setSelectedLocations, location)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500"
                          />
                          <span className={`text-sm ${isSelected ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                            {location}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">({jobCount})</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Education Filter Section */}
            <div className="border-b border-slate-200">
              <button
                onClick={() => setEducationExpanded(!educationExpanded)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">Education Level</h3>
                  {selectedEducation.length > 0 && (
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                      {selectedEducation.length}
                    </span>
                  )}
                </div>
                {educationExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {educationExpanded && (
                <div className="px-6 pb-4 space-y-2">
                  {educationLevels.map((education) => {
                    const jobCount = mockJobs.filter(j => j.education === education).length;
                    const isSelected = selectedEducation.includes(education);
                    return (
                      <label
                        key={education}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleFilter(selectedEducation, setSelectedEducation, education)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500"
                          />
                          <span className={`text-sm ${isSelected ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                            {education}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">({jobCount})</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Date Posted Filter Section */}
            <div className="border-b border-slate-200">
              <button
                onClick={() => setDatePostedExpanded(!datePostedExpanded)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">Date Posted</h3>
                  {selectedDatePosted.length > 0 && (
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                      {selectedDatePosted.length}
                    </span>
                  )}
                </div>
                {datePostedExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {datePostedExpanded && (
                <div className="px-6 pb-4 space-y-2">
                  {datePostedOptions.map((datePosted) => {
                    const jobCount = mockJobs.filter(j => isDateInRange(j.postedDate, datePosted)).length;
                    const isSelected = selectedDatePosted.includes(datePosted);
                    return (
                      <label
                        key={datePosted}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleFilter(selectedDatePosted, setSelectedDatePosted, datePosted)}
                            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500"
                          />
                          <span className={`text-sm ${isSelected ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                            {datePosted}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">({jobCount})</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-6">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                Sponsored Visa Jobs
              </h1>
              <p className="text-slate-600">
                Browse companies offering H1B & visa sponsorship opportunities
              </p>
            </div>

            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search by job title or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-6 text-base rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Active Filters & Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-slate-600">
                Showing <span className="font-semibold text-slate-900">{filteredJobs.length}</span> {filteredJobs.length === 1 ? "job" : "jobs"}
              </p>
              {activeFiltersCount > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  {selectedTypes.map(type => (
                    <span key={type} className="px-3 py-1 bg-sky-100 text-sky-700 text-sm font-medium rounded-full flex items-center gap-2">
                      {type}
                      <button onClick={() => toggleFilter(selectedTypes, setSelectedTypes, type)} className="hover:text-sky-900">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedLocations.map(location => (
                    <span key={location} className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full flex items-center gap-2">
                      {location}
                      <button onClick={() => toggleFilter(selectedLocations, setSelectedLocations, location)} className="hover:text-green-900">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedEducation.map(edu => (
                    <span key={edu} className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full flex items-center gap-2">
                      {edu}
                      <button onClick={() => toggleFilter(selectedEducation, setSelectedEducation, edu)} className="hover:text-purple-900">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedDatePosted.map(datePosted => (
                    <span key={datePosted} className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full flex items-center gap-2">
                      {datePosted}
                      <button onClick={() => toggleFilter(selectedDatePosted, setSelectedDatePosted, datePosted)} className="hover:text-orange-900">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Job Listings */}
            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No jobs found</h3>
                <p className="text-slate-600">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-sky-300 transition-all group"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      {/* Job Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          {/* Company Logo */}
                          <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-lg font-bold flex-shrink-0">
                            {job.company[0]}
                          </div>

                          {/* Job Details */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-sky-600 transition-colors">
                              {job.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 mb-2">
                              <div className="flex items-center gap-1.5">
                                <Building2 className="w-4 h-4 text-sky-600" />
                                <span className="font-semibold">{job.company}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-slate-400" />
                                <span>{job.location}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                                {job.type}
                              </span>
                              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                                {job.education}
                              </span>
                              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                Visa Sponsorship
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Apply Button */}
                      <Button
                        onClick={() => handleApply(job.url)}
                        className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white rounded-full px-6 py-5 font-semibold shadow-sm group-hover:shadow-md transition-all lg:flex-shrink-0"
                      >
                        Apply Now
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}