# JobAutometa Dashboard Access Guide

## 📋 Overview

JobAutometa now has **TWO separate dashboards**:

### 1. **User Dashboard** (For Job Seekers)
- Browse sponsored visa jobs
- Filter by job type, location, education
- Apply to jobs directly

### 2. **Admin Dashboard** (For JobAutometa Employees)
- Add new job postings
- Edit existing jobs
- Delete jobs
- Manage all job listings

---

## 🔐 How to Access

### **User Dashboard**
1. Go to **About Page** on the website
2. Scroll to "Cancel anytime" section
3. Click **"Browse Sponsored Visa Jobs Dashboard"**
4. OR navigate directly to `/dashboard` in your browser

**URL to test manually:** 
```
Change currentPage state to "dashboard" in App.tsx
```

### **Admin Dashboard** (For Employees)
**URL to test manually:**
```
Change currentPage state to "admin" in App.tsx
```

---

## 🎯 Admin Dashboard Features

### **Add New Job**
1. Click **"Add New Job"** button
2. Fill in the form:
   - **Company Name** (e.g., Google)
   - **Job Title** (e.g., Senior Software Engineer)
   - **Job Type** (Dropdown: Software, Data & Analytics, etc.)
   - **Location** (Dropdown: California, Washington, etc.)
   - **Education Level** (Dropdown: Bachelor's, Master's, etc.)
   - **Job URL** (Paste the career page URL)
3. Click **"Save Job"**

### **Edit Job**
1. Click the **Edit icon** (✏️) next to any job
2. Update the fields
3. Click **"Update Job"**

### **Delete Job**
1. Click the **Delete icon** (🗑️) next to any job
2. Confirm deletion

### **View Job**
1. Click the **External link icon** (↗️) to open the job posting

---

## 📊 Admin Dashboard Stats

The dashboard shows:
- **Total Jobs** - All jobs in the system
- **Posted Today** - Jobs added today
- **Companies** - Unique companies count

---

## 🎨 Design Features

### **Admin Panel**
✅ Dark blue gradient header with "ADMIN PANEL" badge
✅ Stats cards with metrics
✅ Form with dropdowns for Job Type, Location, Education
✅ Table view of all jobs
✅ Edit/Delete/View actions
✅ Form validation

### **User Dashboard**
✅ Clean white interface
✅ Collapsible filters (closed by default)
✅ Search functionality
✅ Active filter badges
✅ Apply Now button → redirects to job URL

---

## 🔄 Data Flow

```
Admin adds job → Job appears in table → Job shows in User Dashboard → User clicks Apply → Redirects to job URL
```

---

## 🚀 Next Steps for Production

### **Backend Integration**

Replace mock data with your API:

**Admin Dashboard:**
```typescript
// Add job
const response = await fetch('/api/jobs', {
  method: 'POST',
  body: JSON.stringify(formData)
});

// Get all jobs
const jobs = await fetch('/api/jobs').then(res => res.json());

// Update job
await fetch(`/api/jobs/${id}`, {
  method: 'PUT',
  body: JSON.stringify(formData)
});

// Delete job
await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
```

**User Dashboard:**
```typescript
// Fetch jobs with filters
const jobs = await fetch('/api/jobs/public').then(res => res.json());
```

### **Authentication**

Add proper login flow:
- User login → User Dashboard
- Admin login → Admin Dashboard
- Role-based access control

---

## 📝 Notes

- All jobs are currently stored in local state (will reset on refresh)
- In production, connect to your backend API
- Admin dashboard should be protected with authentication
- Job URLs should be validated before saving
