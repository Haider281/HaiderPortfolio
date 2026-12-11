
import { useEffect, useState } from "react";
import { Mail, RefreshCw, MessageSquare } from "lucide-react";

function AdminDashboard({ token, onLogout }) {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "`${import.meta.env.VITE_API_BASE_URL}/api/Enquiries`",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.status === 401 || response.status === 403) {
        throw new Error("Your session is invalid. Please log in again.");
      }

      if (!response.ok) {
        throw new Error("Failed to fetch enquiries.");
      }

      const data = await response.json();
      setEnquiries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [token]);

  return (
    <div className="admin-container">
     <div className="admin-header">
  <div>
    <h1>Admin Dashboard</h1>
    <p>Manage your portfolio enquiries.</p>
  </div>

  <div className="admin-actions">
    <button onClick={fetchEnquiries} disabled={loading}>
      <RefreshCw size={16} />
      Refresh
    </button>

    <button onClick={onLogout}>
      Logout
    </button>
  </div>
</div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <MessageSquare size={24} />
          <h2>{enquiries.length}</h2>
          <p>Total Enquiries</p>
        </div>
      </div>

      <div className="enquiries-section">
        <h2>Recent Enquiries</h2>

        {loading && <p>Loading enquiries...</p>}

        {error && <p className="admin-error">{error}</p>}

        {!loading && !error && enquiries.length === 0 && (
          <p>No enquiries found.</p>
        )}

        {!loading && !error && enquiries.map((item) => (
          <div className="enquiry-card" key={item.id}>
            <div className="enquiry-top">
              <div>
                <h3>{item.name}</h3>
                <p>{item.email}</p>
              </div>
              <Mail size={20} />
            </div>

            <h4>{item.subject}</h4>
            <p>{item.message}</p>

            <small>
              {new Date(item.createdAt).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
