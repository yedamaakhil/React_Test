import { Link } from 'react-router-dom'
import './style.css'

export default function Index() {
  return (
    <div className="landing-wrapper">
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">Welcome to PopX</h1>
          <p className="landing-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        
        <div className="landing-button-group">
          <Link to="/create-account" className="landing-link">
            <button className="landing-btn landing-btn-primary">Create Account</button>
          </Link>
          <Link to="/login" className="landing-link">
            <button className="landing-btn landing-btn-secondary">Already Registered? Login</button>
          </Link>
        </div>
      </div>
    </div>
  )
}