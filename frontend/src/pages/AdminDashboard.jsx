
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [plans, setPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    planName: "",
    description: "",
    price: "",
    duration: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Reference to the plan form
  const formSectionRef = useRef(null);

  const headers = {
    Authorization: `Bearer ${token}`
  };

  useEffect(() => {
    if (!token || localStorage.getItem("role") !== "ADMIN") {
      navigate("/admin/login");
      return;
    }

    fetchPlans();
    fetchSubscriptions();
  }, []);

  // Fetch all active plans
  const fetchPlans = async () => {
    try {
      const response = await axios.get(`${API}/plans`);
      setPlans(response.data.plans || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to fetch plans"
      );
    }
  };

  // Fetch all subscriptions
  const fetchSubscriptions = async () => {
    try {
      const response = await axios.get(
        `${API}/subscriptions/admin/all`,
        { headers }
      );

      setSubscriptions(response.data.subscriptions || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to fetch subscriptions"
      );
    }
  };

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      planName: "",
      description: "",
      price: "",
      duration: ""
    });

    setEditingId(null);
  };

  // Create or update plan
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const data = {
        ...formData,
        price: Number(formData.price),
        duration: Number(formData.duration)
      };

      if (editingId) {
        await axios.put(
          `${API}/plans/${editingId}`,
          data,
          { headers }
        );

        setMessage("Plan updated successfully!");
      } else {
        await axios.post(
          `${API}/plans`,
          data,
          { headers }
        );

        setMessage("Plan created successfully!");
      }

      resetForm();
      await fetchPlans();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Plan operation failed"
      );
    }
  };

  // Edit selected plan
  const editPlan = (plan) => {
    setEditingId(plan._id);

    setFormData({
      planName: plan.planName,
      description: plan.description,
      price: plan.price,
      duration: plan.duration
    });

    setMessage("");

    // Scroll to the update form
    setTimeout(() => {
      formSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  };

  // Deactivate plan
  const deactivatePlan = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to deactivate this plan?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API}/plans/${id}`, { headers });

      setMessage("Plan deactivated successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchPlans();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to deactivate plan"
      );
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/admin/login");
  };

  return (
    <div className="dashboard-page">

      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Manage subscription plans and monitor users.</p>
        </div>

        <button onClick={logout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        {/* Create or Update Plan */}
        <section
          className="dashboard-section"
          ref={formSectionRef}
        >
          <h3>
            {editingId ? "Update Plan" : "Create New Plan"}
          </h3>

          <form onSubmit={handleSubmit}>

            <label>Plan Name</label>
            <input
              type="text"
              name="planName"
              placeholder="Enter plan name"
              value={formData.planName}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <input
              type="text"
              name="description"
              placeholder="Enter description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <label>Price (₹)</label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <label>Duration (days)</label>
            <input
              type="number"
              name="duration"
              placeholder="Enter duration"
              min="1"
              value={formData.duration}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editingId ? "Update Plan" : "Create Plan"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}

          </form>
        </section>

        {/* Success or Error Message */}
        {message && (
          <p className="dashboard-message">
            {message}
          </p>
        )}

        {/* Manage Plans */}
        <section className="dashboard-section">
          <h3>Manage Plans</h3>

          {plans.length === 0 ? (
            <p className="empty-message">
              No active plans available.
            </p>
          ) : (
            <div className="plans-grid">

              {plans.map((plan) => (
                <div
                  className="dashboard-plan-card"
                  key={plan._id}
                >
                  <h4>{plan.planName}</h4>

                  <p>{plan.description}</p>

                  <p className="plan-price">
                    ₹{plan.price}
                  </p>

                  <p className="plan-duration">
                    {plan.duration} days
                  </p>

                  <button
                    type="button"
                    onClick={() => editPlan(plan)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deactivatePlan(plan._id)}
                  >
                    Deactivate
                  </button>

                </div>
              ))}

            </div>
          )}
        </section>

        {/* All Subscriptions */}
        <section className="dashboard-section">
          <h3>All Subscriptions</h3>

          {subscriptions.length === 0 ? (
            <p className="empty-message">
              No subscriptions found.
            </p>
          ) : (
            <div className="subscriptions-list">

              {subscriptions.map((subscription) => (
                <div
                  className="subscription-card"
                  key={subscription._id}
                >
                  <div>
                    <p>
                      <strong>User:</strong>{" "}
                      {subscription.userId?.name || "User"}
                    </p>

                    <p>
                      <strong>Plan:</strong>{" "}
                      {subscription.planId?.planName || "Plan"}
                    </p>

                    <p>
                      <strong>Status:</strong>{" "}
                      {subscription.status}
                    </p>

                    <p>
                      <strong>End Date:</strong>{" "}
                      {new Date(
                        subscription.endDate
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
