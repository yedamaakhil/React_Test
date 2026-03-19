import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        <h1 className="dashboard-title">Account Settings</h1>
        
        <div className="dashboard-profile-section">
          <div className="dashboard-avatar-container">
            <img 
              src="https://i.pravatar.cc/150?img=47" 
              alt="Profile" 
              className="dashboard-avatar-img"
            />
            <div className="dashboard-camera-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </div>
          </div>
          
          <div className="dashboard-user-info">
            <h2 className="dashboard-user-name">Marry Doe</h2>
            <p className="dashboard-user-email">Marry@Gmail.Com</p>
          </div>
        </div>

        <hr className="dashboard-divider" />

        <p className="dashboard-description">
          Lorem Ipsum Dolor Sit Amet, Consectetur<br />
          Sadipscing Elitr, Sed Diam Nonumy Eirmod<br />
          Tempor Invidunt Ut Labore Et Dolore Magna<br />
          Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}