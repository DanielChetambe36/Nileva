import { useState, useEffect } from "react";
import "./Login.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../redux/slices/auth/authActions";
import { selectIsAuthenticated, selectAuthLoading, selectActiveRole, selectAuthErrors } from "../../redux/slices/auth/authSelectors";
import {  Link } from "react-router-dom";

function LoginPage() {

const dispatch = useDispatch();
const navigate = useNavigate();

const isAuthenticated = useSelector(selectIsAuthenticated);
const loading = useSelector(selectAuthLoading).login;
const error = useSelector(selectAuthErrors).login;
const registerLoading = useSelector(selectAuthLoading).register;
const registerError = useSelector(selectAuthErrors).register;
const activeRole = useSelector(selectActiveRole);
  const [activeForm, setActiveForm] = useState("login");
  
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [registerMessage, setRegisterMessage] = useState("");


  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    role: "",
    firstName: "",
    lastName: "",
    email: "",
    phone:"",
    password: "",
    confirmPassword: "",
  });

  // HANDLE INPUTS
  const handleLoginChange = (e) => {
    setLoginData((prev) => ({
    ...prev,
    [e.target.name]: e.target.value,
}));
  };

  const handleRegisterChange = (e) => {
    setRegisterData((prev) => ({
    ...prev,
    [e.target.name]: e.target.value,
}));
  }

  // REGISTER
  const handleRegisterSubmit = async(e) => {
    e.preventDefault();

      if (registerData.password !== registerData.confirmPassword) {
           alert("Passwords do not match.");
      return;
    }
       if (registerData.password.length < 8) {
      setRegisterMessage("Password must contain at least 8 characters.");
      return;
    }

      const user = {
      role: registerData.role,
      firstName: registerData.firstName.trim(),
      lastName: registerData.last_name.trim(),
      email: registerData.email.trim(),
      phone: registerData.phone.trim(),
      password: registerData.password.trim(),
    };      

      try {
        await dispatch(registerUser(user)).unwrap();
        setRegisterData({
        role: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
        });
        
        setRegisterMessage("");
          alert("Registration successful!");
          setActiveForm("login");
      } catch (err) {
          console.error("Registration failed:",err);
      }
    }

  // LOGIN
 const handleLoginSubmit = async (e) => {
    e.preventDefault();

   try {
     await dispatch(loginUser(loginData)).unwrap();
    setLoginData ({
        email: "",
        password: "",
    });
      alert("Login successful!");
   } catch (err) {
    console.error("Login failed:",err);
   }
};

    // ROLE BASED REDIRECT
   useEffect(() => {

     if (!isAuthenticated) return;
     
     const role = String(activeRole || "").toLowerCase();

    switch (role) {

        case "customer":
            navigate("/acount");
            break;

        case "retailer":
            navigate("/dashboard");
            break;

        case "courier":
            navigate("/courier");
            break;

        default:
            navigate("/acount");
    }

  }, [isAuthenticated, activeRole, navigate]);

  return (
    <div className="container">

       {/* BRANDING */}
        <div className="auth-brand">
          <div className="brand-logo">
            <span>TP</span>
          </div>

          <h1>TradePulse ShopX</h1>

          <p>Smart Retail. Smarter Connections.</p>
        </div>
      <div className="form-container">

        {/* TOGGLE */}
        <div className="form-toggle">
          <button
            className={activeForm === "login" ? "active" : ""}
            onClick={() => setActiveForm("login")}
          >
            User Login
          </button>

          <button
            className={activeForm === "register" ? "active" : ""}
            onClick={() => setActiveForm("register")}
          >
            Register
          </button>
        </div>

        {/* LOGIN FORM */}
        {activeForm === "login" && (
          <form className="form active" onSubmit={handleLoginSubmit}>
            <div className="form-heading">
                <h2>Welcome Back!</h2>

                <p>
                  Sign in to continue to your TradePulse account.
                </p>
              </div>
            <label htmlFor="login-password">
                  Email
                </label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={loginData.email}
              required
              onChange={handleLoginChange}
            />

            
            <label htmlFor="login-password">
                  Password
                </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              required
              onChange={handleLoginChange}
            />

           <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
            
             {/* FORGOT PASSWORD */}
             <div className="forgot-password">
                  <Link to="/forgot-password">
                      Forgot your password?
                  </Link>
              </div>

            <p className="message">
              Don't have an account?
              <span onClick={() => setActiveForm("register")}>
                {" "}Create Acount
              </span>
            </p>
          </form>
        )}

        {/* REGISTER FORM */}
        {activeForm === "register" && (
          <form className="form active" onSubmit={handleRegisterSubmit}>
            <h2>Register</h2>

              {/* ROLE */}
              <div className="input-group">
                <label htmlFor="register-role">
                  Account Type
                </label>

                <select
                  id="register-role"
                  name="role"
                  value={registerData.role}
                  onChange={handleRegisterChange}
                  required
                >
                  <option value="">Select your account type</option>
                  <option value="CUSTOMER">Customer</option>
                  <option value="RETAILER">Retailer</option>
                  <option value="SUPPLIER">Supplier</option>
                  <option value="WHOLESALER">Wholesaler</option>
                  <option value="COURIER">Courier</option>
                </select>
              </div>

              {/* FIRST AND LAST NAME */}
              <div className="form-row">

                <div className="input-group">
                  <label htmlFor="firstName">
                    First Name
                  </label>

                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={registerData.firstName}
                    onChange={handleRegisterChange}
                    autoComplete="given-name"
                    required
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="lastName">
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={registerData.lastName}
                    onChange={handleRegisterChange}
                    autoComplete="family-name"
                    required
                  />
                </div>

              </div>

              {/* EMAIL */}
              <div className="input-group">
                <label htmlFor="register-email">
                  Email Address
                </label>

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* PHONE */}
              <div className="input-group">
                <label htmlFor="register-phone">
                  Phone Number
                </label>

                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  placeholder="e.g. 0712345678"
                  value={registerData.phone}
                  onChange={handleRegisterChange}
                  autoComplete="tel"
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="input-group">
                <label htmlFor="register-password">
                  Password
                </label>

                <div className="password-wrapper">
                  <input
                    id="register-password"
                    type={showRegisterPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password (minimum 8 characters)"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    autoComplete="new-password"
                    required
                    minLength={8}
                  />
                </div>

            </div>
            
            {/* PASSWORD */}
              <div className="input-group">
                <label htmlFor="register-ConfirnPassword">
                  Confirm Password
                </label>

                <div className="password-wrapper">
                  <input
                    id="register-ConfimPassword"
                    type={showRegisterPassword ? "text" : "password"}
                    name="ConfirmPassword"
                    placeholder="Confirm Your password (minimum 8 characters)"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    autoComplete="new-password"
                    required
                    minLength={8}
                  />
                </div>

              </div>
            
           <button disabled={registerLoading}>
              {registerLoading ? "Registering..." : "Submit"}
          </button>
          {registerError && (
              <div className="error-message">
                  {registerError}
              </div>
          )}
            <p className="message">
              Already have an account?
              <span onClick={() => setActiveForm("login")}>
                {" "}Login
              </span>
            </p>
          </form>
        )}


         {/* LOGIN FORM */}
        {activeForm === "option" && (
          <form className="form active" onSubmit={handleLoginSubmit}>
            <h2> Login</h2>
           {error && (
            <div className="error-message">
              {typeof error === "string"
                ? error
                : JSON.stringify(error)}
            </div>
          )}
            <button type="button" onClick={() => setActiveForm("login")}>Login</button>
           
            <p className="message">  
               {" "}Don't have an account?
              <span onClick={() => setActiveForm("register")}>
                {" "}Register
              </span>
            </p>
          </form>
        )}
      </div>
      {/* FOOTER */}
        <div className="auth-footer">
          <p>
            © {new Date().getFullYear()} TradePulse Technologies.
            All rights reserved.
          </p>

          <span>
            Smart Retail. Smarter Connections.
          </span>
        </div>
    </div>
  );
 };
export default LoginPage;