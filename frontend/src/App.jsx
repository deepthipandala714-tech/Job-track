import { useState, useEffect } from 'react';

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    location: '',
    status: 'Applied',
  });

  const API_URL = "https://" + "job-track-3." + "onrender.com" + "/api/jobs";

  const fetchJobs = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ companyName: '', jobRole: '', location: '', status: 'Applied' });
        fetchJobs();
      }
    } catch (err) {
      console.error('Error adding job:', err);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchJobs();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchJobs();
    } catch (err) {
      console.error('Error deleting job:', err);
    }
  };

  const statusColors = {
    Applied: { bg: '#dbeafe', text: '#1e40af' },
    Interview: { bg: '#fef3c7', text: '#92400e' },
    Selected: { bg: '#dcfce7', text: '#166534' },
    Rejected: { bg: '#fee2e2', text: '#991b1b' },
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.companyName.toLowerCase().includes(search.toLowerCase()) ||
      job.jobRole.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'All' || job.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const counts = {
    Total: jobs.length,
    Applied: jobs.filter((j) => j.status === 'Applied').length,
    Interview: jobs.filter((j) => j.status === 'Interview').length,
    Selected: jobs.filter((j) => j.status === 'Selected').length,
  };

  return (
    <div style={{ maxWidth: '850px', margin: '30px auto', fontFamily: 'system-ui, sans-serif', padding: '0 20px', color: '#1f2937' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>Job Track Dashboard</h1>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '25px' }}>
        {Object.entries(counts).map(([label, value]) => (
          <div key={label} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Add Job Form */}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', background: '#f8fafc', padding: '18px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '25px' }}>
        <input
          type="text"
          placeholder="Company Name *"
          value={formData.companyName}
          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          required
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <input
          type="text"
          placeholder="Job Role *"
          value={formData.jobRole}
          onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
          required
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <input
          type="text"
          placeholder="Location (e.g. Hyderabad, Remote)"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
        <button
          type="submit"
          style={{ gridColumn: 'span 2', padding: '11px', backgroundColor: '#2563eb', color: 'white', fontWeight: '600', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          + Add Job Application
        </button>
      </form>

      {/* Search and Filter Bar */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Job List */}
      {filteredJobs.length === 0 ? (
        <p style={{ color: '#64748b' }}>No matching job applications found.</p>
      ) : (
        <div style={{ display: 'grid', gap: '10px' }}>
          {filteredJobs.map((job) => {
            const badge = statusColors[job.status] || statusColors.Applied;
            return (
              <div
                key={job._id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '15px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'white',
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '17px' }}>{job.jobRole} — {job.companyName}</h3>
                  <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>
                    {job.location || 'Not specified'} • Applied {new Date(job.appliedDate).toLocaleDateString()}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <select
                    value={job.status}
                    onChange={(e) => handleStatusChange(job._id, e.target.value)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '20px',
                      border: 'none',
                      fontWeight: '600',
                      backgroundColor: badge.bg,
                      color: badge.text,
                      cursor: 'pointer',
                    }}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  <button
                    onClick={() => handleDelete(job._id)}
                    style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;