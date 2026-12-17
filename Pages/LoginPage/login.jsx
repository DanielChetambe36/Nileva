import { useState, useEffect } from "react";
import "./Login.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../redux/slices/auth/authActions";
import { selectIsAuthenticated, selectAuthLoading, selectActiveRole,selectLoginError,selectCurrentUser, selectAuthErrors } from "../../redux/slices/auth/authSelectors";
import {  Link } from "react-router-dom";

function LoginPage() {

const dispatch = useDispatch();
const navigate = useNavigate();

const isAuthenticated = useSelector(selectIsAuthenticated);
const loading = useSelector(selectAuthLoading).login;
const error = useSelector(selectLoginError);
const registerLoading = useSelector(selectAuthLoading).register;
const registerError = useSelector(selectAuthErrors).register;
  const activeRole = useSelector(selectActiveRole);
  const currentUser = useSelector(selectCurrentUser);

  console.log("AUTH DEBUG:", {
    isAuthenticated,
    activeRole,
    currentUser: useSelector(state => state.auth.user)
});
  
  const [activeForm, setActiveForm] = useState("login");
  
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [registerMessage, setRegisterMessage] = useState("");
  const [loginMessage, setLoginMessage] = useState("");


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
    password: ""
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
  
const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    setRegisterMessage("");

    if (registerData.password.length < 8) {
        setRegisterMessage("Password must contain at least 8 characters.");
        return;
    }

    const user = {
        role: registerData.role,
        firstName: registerData.firstName.trim(),
        lastName: registerData.lastName.trim(),
        email: registerData.email.trim(),
        phone: registerData.phone.trim(),
        password: registerData.password,
    };

    try {
        // Register user through Redux
        await dispatch(registerUser(user)).unwrap();

        // Clear form after successful registration
        setRegisterData({
            role: "",
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            password: ""
        });

        setRegisterMessage("");

        alert("Registration successful!");

        // Switch to login form
        setActiveForm("login");

    } catch (err) {
        console.error("Registration failed:", err);

        setRegisterMessage(
            typeof err === "string"
                ? err
                : err?.message || "Registration failed. Please try again."
        );
    }
};


 // LOGIN
const handleLoginSubmit = async (e) => {
    e.preventDefault();

    setLoginMessage("");

    try {
        // Request notification permission
        if ("Notification" in window &&
            Notification.permission === "default") {

            await Notification.requestPermission();
        }

        // Authenticate user through Redux
        await dispatch(loginUser(loginData)).unwrap();

        // Clear form after successful login
        setLoginData({
            email: "",
            password: "",
        });

        // Display desktop notification
        if (
            "Notification" in window &&
            Notification.permission === "granted"
        ) {
            new Notification("TradePulse ShopX", {
                body: "Login successful! Welcome back to TradePulse.",
                icon: "/logo.png",
                tag: "tradepulse-login"
            });
        }

    } catch (err) {
        console.error("Login failed:", err);

        setLoginMessage(
            typeof err === "string"
                ? err
                : err?.message || "Login failed. Please check your credentials."
        );
    }
};

    // ROLE BASED REDIRECT
useEffect(() => {
  if (!isAuthenticated) return;

  const role = String(
    activeRole || currentUser?.role || ""
  ).toUpperCase();

  if (!role) return;

  switch (role) {
    case "CUSTOMER":
      navigate("/account", { replace: true });
      break;

    case "RETAILER":
      navigate("/dashboard", { replace: true });
      break;

    case "COURIER":
      navigate("/courier", { replace: true });
      break;

    case "SUPPLIER":
    case "WHOLESALER":
      navigate("/dashboard", { replace: true });
      break;

    default:
      console.error("Unknown user role:", role);
  }
}, [isAuthenticated, activeRole, currentUser, navigate]);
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

            {(error || loginMessage) && (
                <div className="error-message">
                    {loginMessage ||
                        (typeof error === "string"
                            ? error
                            : JSON.stringify(error))}
                </div>
            )}
            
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
            
            
           <button disabled={registerLoading}>
              {registerLoading ? "Registering..." : "Submit"}
          </button>
          
        {(registerError || registerMessage) && (
            <div className="error-message">
                {registerMessage ||
                    (typeof registerError === "string"
                        ? registerError
                        : registerError?.message || "Registration failed. Please try again.")}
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