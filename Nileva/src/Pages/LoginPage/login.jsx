import { useState } from "react";
import "./Login.css";

function LoginPage() {
  const [activeForm, setActiveForm] = useState("option");
  const [role, setRole] = useState("");

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    role: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
  });

  // HANDLE INPUTS
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });

    if (e.target.name === "role") {
      setRole(e.target.value);
    }
  };

  // REGISTER
  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    if (registerData.password !== registerData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const user = {
      role: registerData.role,
      name: registerData.name,
      email: registerData.email,
      password: registerData.password,
      address: registerData.address
    };

    localStorage.setItem(registerData.email, JSON.stringify(user));

    alert("Registration successful!");
    setActiveForm("login");
  };

  // LOGIN
  const handleLoginSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem(loginData.email));

    if (!storedUser || storedUser.password !== loginData.password) {
      alert("Invalid credentials!");
      return;
    }

    // ROLE BASED REDIRECT
    switch (storedUser.role) {
      case "customer":
        window.location.href = "/acount";
        break;
      case "retailer":
        window.location.href = "/dashBoard";
        break;
      case "supplier":
        window.location.href = "/supplier";
        break;
      case "wholesaler":
        window.location.href = "/wholesaler";
        break;
      case "admin":
        window.location.href = "/adminPortal";
        break;
      default:
        alert("Role not recognized!");
    }
  };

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
              required
              onChange={handleLoginChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleLoginChange}
            />

            <button type="submit">Login</button>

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

            <select
              name="role"
              required
              onChange={handleRegisterChange}
            >
              <option value="">Select Role</option>
              <option value="customer">Customer</option>
              <option value="retailer">Retailer</option>
              <option value="supplier">Supplier</option>
              <option value="wholesaler">Wholesaler</option>
              <option value="courier">Courier</option>
              <option value="admin">Admin</option>
            </select>

            <input
              type="text"
              name="name"
              placeholder="Full Name / Business Name"
              required
              onChange={handleRegisterChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              onChange={handleRegisterChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleRegisterChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              onChange={handleRegisterChange}
            />

            {/* DYNAMIC ROLE FIELDS (React version of innerHTML) */}
            {role === "customer" && (
              <input type="text" placeholder="Home Address" required onChange={handleRegisterChange} />
            )}

            {role === "retailer" && (
              <>
                <input type="text" placeholder="Shop Name" required  onChange={handleRegisterChange}/>
                <input type="text" placeholder="Shop Location" required  onChange={handleRegisterChange}/>
                <input type="text" placeholder="+254 700 000 000" required  onChange={handleRegisterChange}/>
              </>
            )}

            {role === "supplier" && (
              <>
                <input type="text" placeholder="Company Name" required  onChange={handleRegisterChange}/>
                <input type="text" placeholder="Products Supplied" required  onChange={handleRegisterChange}/>
                <input type="text" placeholder="+254 700 000 000" required  onChange={handleRegisterChange}/>
              </>
            )}

            {role === "wholesaler" && (
              <>
              <input type="text" placeholder="Shop Name" required  onChange={handleRegisterChange}/>
              <input type="text" placeholder="Shop Location" required  onChange={handleRegisterChange}/>
              <input type="text" placeholder="+254 700 000 000" required  onChange={handleRegisterChange}/>
              </>
            )}

             <button type="register">Submit</button>

            <p className="message">
              Already have an account?
              <span onClick={() => setActiveForm("login")}>
                {" "}Login
              </span>
            </p>
          </form>
        )}

        {/* LOGIN FORM */}
        {activeForm === "LoginToStore" && (
          <form className="form active" onSubmit={handleLoginSubmit}>
            <h2> Store Login</h2>

             <input
              type="email"
              name="email"
              placeholder="Email"
              required
              onChange={handleLoginChange}
            />

             <input
              type="password"
              name="password"
              placeholder="Password"
              required
              onChange={handleLoginChange}
            />

             <input
              type="secretCode"
              name="secretCode"
              placeholder="Store Code"
              required
              onChange={handleLoginChange}
            />

            <button type="submit">Login</button>

            <p className="message">  
               {" "}Don't have an account?
              <span onClick={() => setActiveForm("register")}>
                {" "}Register
              </span>
            </p>
          </form>
        )}

         {/* LOGIN FORM */}
        {activeForm === "option" && (
          <form className="form active" onSubmit={handleLoginSubmit}>
            <h2> Login</h2>

            <button type="submit" onClick={() => setActiveForm("login")}>Login as User</button>
            <button type="submit" onClick={() => setActiveForm("LoginToStore")}>Login as Merchant</button>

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
}

export default LoginPage;