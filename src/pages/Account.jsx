import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import "../styles/Account.css";
import Layout from "../components/Layout";

export default function Account() {
  const { user } = useContext(UserContext);


  return (
    <Layout>
    <div className="mobile-container">
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>

      <div className="profile-card">
        <div className="profile-info">
          <div className="avatar">
            <img
              src="https://i.pravatar.cc/150?img=5"
              alt="profile"
            />
            <span className="camera-icon">📷</span>
          </div>

          <div className="user-details">
            <h3>{user.fullName}</h3>
            <p>{user.email}</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat.
        </p>
      </div>
    </div>
    </Layout>
  );
}