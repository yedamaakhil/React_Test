import "./CreateAccount.css";
import { Link } from "react-router-dom";

export default function CreateAccount() {
  return (
    <div className="ca-wrapper">
      <div className="ca-container">
        <h2 className="ca-title">
          Create your <br /> PopX account
        </h2>

        <form className="ca-form">
          <fieldset className="ca-fieldset">
            <legend className="ca-legend">Full Name<span className="ca-required">*</span></legend>
            <input type="text" className="ca-input" placeholder="Marry Doe" />
          </fieldset>

          <fieldset className="ca-fieldset">
            <legend className="ca-legend">Phone number<span className="ca-required">*</span></legend>
            <input type="tel" className="ca-input" placeholder="Marry Doe" />
          </fieldset>

          <fieldset className="ca-fieldset">
            <legend className="ca-legend">Email address<span className="ca-required">*</span></legend>
            <input type="email" className="ca-input" placeholder="Marry Doe" />
          </fieldset>

          <fieldset className="ca-fieldset">
            <legend className="ca-legend">Password<span className="ca-required">*</span></legend>
            <input type="password" className="ca-input" placeholder="Marry Doe" />
          </fieldset>

          <fieldset className="ca-fieldset">
            <legend className="ca-legend">Company name</legend>
            <input type="text" className="ca-input" placeholder="Marry Doe" />
          </fieldset>

          <fieldset className="ca-fieldset ca-radio-fieldset">
            <legend className="ca-legend">Are you an Agency?<span className="ca-required">*</span></legend>
            <div className="ca-radio-options">
              <label className="ca-radio-option">
                <input type="radio" name="agency" defaultChecked className="ca-radio-input" /> Yes
              </label>
              <label className="ca-radio-option">
                <input type="radio" name="agency" className="ca-radio-input" /> No
              </label>
            </div>
          </fieldset>

          <Link to="/dashboard"><button className="ca-create-btn">Create Account</button></Link>
        </form>
      </div>
    </div>
  );
}