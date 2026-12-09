
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [plans, setPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token || localStorage.getItem("role") !== "USER") {
      navigate("/login");
      return;
    }

    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const planResponse = await axios.get(
        "http://localhost:5000/api/plans"
      );

      setPlans(planResponse.data.plans || []);

      const subscriptionResponse = await axios.get(
        "http://localhost:5000/api/subscriptions/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSubscriptions(
        subscriptionResponse.data.subscriptions || []
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to load dashboard"
      );
    }
  };

  const subscribe = async (planId) => {
    try {
      await axios.post(
        "http://localhost:5000/api/subscriptions",
        { planId },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Subscription created successfully!");
      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Subscription failed"
      );
    }
  };

  const cancelSubscription = async (subscriptionId) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/subscriptions/${subscriptionId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage("Subscription cancelled successfully!");
      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Cancellation failed"
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">

      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div>
          <h1>User Dashboard</h1>
          <p>Manage your subscription plans and account.</p>
        </div>

        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        {/* Message */}
        {message && (
          <div className="dashboard-message">
            {message}
          </div>
        )}

        {/* Available Plans */}
        <section className="dashboard-section">
          <h2>Available Plans</h2>
          <p className="section-description">
            Explore our available plans and choose the one
            that suits your needs.
          </p>

          {plans.length === 0 ? (
            <p className="empty-message">
              No active plans available at the moment.
            </p>
          ) : (
            <div className="plans-grid">
              {plans.map((plan) => (
                <div className="dashboard-plan-card" key={plan._id}>
                  <h3>{plan.planName}</h3>

                  <p>{plan.description}</p>

                  <h2 className="plan-price">
                    ₹{plan.price}
                  </h2>

                  <p className="plan-duration">
                    Duration: {plan.duration} days
                  </p>

                  <button
                    onClick={() => subscribe(plan._id)}
                  >
                    Subscribe
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* My Subscriptions */}
        <section className="dashboard-section">
          <h2>My Subscriptions</h2>

          <p className="section-description">
            View and manage your current and previous subscriptions.
          </p>

          {subscriptions.length === 0 ? (
            <p className="empty-message">
              You haven't subscribed to any plans yet.
            </p>
          ) : (
            <div className="subscriptions-list">
              {subscriptions.map((subscription) => (
                <div
                  className="subscription-card"
                  key={subscription._id}
                >
                  <div>
                    <h3>
                      {subscription.planId?.planName || "Plan"}
                    </h3>

                    <p>
                      Status:{" "}
                      <span
                        className={`status-label ${subscription.status?.toLowerCase()}`}
                      >
                        {subscription.status}
                      </span>
                    </p>

                    <p>
                      End Date:{" "}
                      {new Date(
                        subscription.endDate
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  {subscription.status === "ACTIVE" && (
                    <button
                      className="cancel-button"
                      onClick={() =>
                        cancelSubscription(subscription._id)
                      }
                    >
                      Cancel Subscription
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default UserDashboard;
