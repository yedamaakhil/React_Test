import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">Signin to your<br />PopX account</h1>

        <p className="login-description">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <form className="login-form">
          <fieldset className="login-fieldset">
            <legend className="login-legend">Email Address</legend>
            <input 
              type="email" 
              className="login-input" 
              placeholder="Enter email address" 
            />
          </fieldset>

          <fieldset className="login-fieldset">
            <legend className="login-legend">Password</legend>
            <input 
              type="password" 
              className="login-input" 
              placeholder="Enter password" 
            />
          </fieldset>

          <Link to="/create-account" className="login-link">
            <button className="login-btn" disabled >Login</button>
          </Link>
        </form>
      </div>
    </div>
  );
}