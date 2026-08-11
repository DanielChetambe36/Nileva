import { useState, useEffect } from "react";
import "./Login.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../redux/slices/auth/authActions";
import { selectIsAuthenticated, selectAuthLoading, selectActiveRole, selectAuthErrors } from "../../redux/slices/auth/authSelectors";

function LoginPage() {

const dispatch = useDispatch();
const navigate = useNavigate();

const isAuthenticated = useSelector(selectIsAuthenticated);
const loading = useSelector(selectAuthLoading).login;
const error = useSelector(selectAuthErrors).login;
const registerLoading = useSelector(selectAuthLoading).register;
const registerError = useSelector(selectAuthErrors).register;
const activeRole = useSelector(selectActiveRole);
const [activeForm, setActiveForm] = useState("option");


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
            return;}

      const user = {
      role: registerData.role,
      firstName: registerData.first_name,
      lastName: registerData.last_name,
      email: registerData.email,
      phone: registerData.phone,
      password: registerData.password,
    };      

      try {
          await dispatch(registerUser(user)).unwrap();
          alert("Registration successful!");
          setActiveForm("login");
      } catch (err) {
          console.error(err);
      }
    }

  // LOGIN
 const handleLoginSubmit = async (e) => {
    e.preventDefault();

   try {
    await dispatch(loginUser(loginData)).unwrap();
   } catch (err) {
    console.error(err);
   }
};

    // ROLE BASED REDIRECT
   useEffect(() => {

    if (!isAuthenticated) return;

    switch (activeRole) {

        case "customer":
            navigate("/acount");
            break;

        case "retailer":
            navigate("/dashboard");
            break;

        case "supplier":
            navigate("/supplier");
            break;

        case "wholesaler":
            navigate("/wholesaler");
            break;

        case "admin":
            navigate("/adminPortal");
            break;

        default:
            navigate("/acount");
    }

  }, [isAuthenticated, activeRole, navigate]);

  return (
    <div className="container">
      <div className="form-container">

        {/* TOGGLE */}
        <div className="form-toggle">
          <button
            className={activeForm === "option" ? "active" : ""}
            onClick={() => setActiveForm("option")}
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
            <h2>Login</h2>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={loginData.email}
              required
              onChange={handleLoginChange}
            />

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

            <p className="message">
              Don't have an account?
              <span onClick={() => setActiveForm("register")}>
                {" "}Register
              </span>
            </p>
          </form>
        )}

        {/* REGISTER FORM */}
        {activeForm === "register" && (
          <form className="form active" onSubmit={handleRegisterSubmit}>
            <h2>Register</h2>
           {error && (
            <div className="error-message">
              {typeof error === "string"
                ? error
                : JSON.stringify(error)}
            </div>
          )}

            <select
              name="role"
              value={registerData.role}
              required
              onChange={handleRegisterChange}
            >
              <option value="">Select Role</option>
              <option value="CUSTOMER">Customer</option>
              <option value="RETAILER">Retailer</option>
              <option value="SUPPLIER">Supplier</option>
              <option value="WHOLESALER">Wholesaler</option>
              <option value="COURIER">Courier</option>
              <option value="ADMIN">Admin</option>
            </select>

            <input
              type="text"
              name="first_name"
              placeholder="firstName"
              value={registerData.first_name || ""}
              required
              onChange={handleRegisterChange}
            />

            <input
              type="text"
              name="last_name"
              placeholder="lastName"
              value={registerData.last_name || ""}
              required
              onChange={handleRegisterChange}
            />

             <input
              type="email"
              name="email"
              placeholder="Email"
              value={registerData.email || ""}
              required
              onChange={handleRegisterChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone_Number"
              value={registerData.phone || ""}
              required
              onChange={handleRegisterChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={registerData.password || ""}
              required
              onChange={handleRegisterChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={registerData.confirmPassword || ""}
              required
              onChange={handleRegisterChange}
            />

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
    </div>
  );
 };
export default LoginPage;