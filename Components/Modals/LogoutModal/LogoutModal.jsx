

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logoutUser } from "../../../redux/Slices/auth/authActions";

import {
  selectUserFullName,
  selectActiveRole,
  selectIsAuthenticated,
  selectLogoutLoading
} from "../../../redux/Slices/auth/authSelectors";

import "./LogoutModal.css";

function LogoutModal({ onClose }) {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Authentication selectors
  const userFullName = useSelector(selectUserFullName);
  const activeRole = useSelector(selectActiveRole);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoggingOut = useSelector(selectLogoutLoading);

 const handleLogout = async () => {

    if (isLoggingOut) return;

    if (!isAuthenticated) {
        localStorage.removeItem("accessToken");
        navigate("/login", { replace: true });
        return;
    }

    try {

        await dispatch(logoutUser()).unwrap();

    } catch (error) {

        console.error("Server logout failed:", error);

    } finally {

        // Always clear the local access token.
        localStorage.removeItem("accessToken");

        // Always redirect after attempting logout.
        navigate("/login", { replace: true });

    }
};

  return (
    <div className="logout-overlay">

      <div className="logout-modal">

        {/* Logout Icon */}
        <div className="logout-icon">
          <span>↪</span>
        </div>

        {/* Heading */}
        <h2>Leaving so soon?</h2>

        <p className="logout-message">
          Hello <strong>{userFullName || "there"}</strong>,
          are you sure you want to log out of your
          Nileva account?
        </p>

        {/* Account Information */}
        <div className="logout-user-info">

          <div className="logout-user-avatar">
            {userFullName
              ? userFullName.charAt(0).toUpperCase()
              : "U"}
          </div>

          <div className="logout-user-details">
            <strong>{userFullName || "Nileva User"}</strong>
            <span>{activeRole || "Account"}</span>
          </div>

        </div>

        {/* Actions */}
        <div className="logout-actions">

          <button
            type="button"
            className="logout-cancel"
            onClick={onClose}
            disabled={isLoggingOut}
          >
            Cancel
          </button>

          <button
            type="button"
            className="logout-confirm"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? "Logging out..." : "Yes, Log Out"}
          </button>

        </div>

        {/* Footer */}
        <span className="logout-footer">
          Thank you for being part of Nileva!
        </span>

      </div>

    </div>
  );
}

export default LogoutModal;
