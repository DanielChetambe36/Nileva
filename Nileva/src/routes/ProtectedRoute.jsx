import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import {
    selectIsAuthenticated,
    selectAuthLoading
} from "../redux/slices/auth/authSelectors";

export default function ProtectedRoute({ children }) {

    const isAuthenticated = useSelector(selectIsAuthenticated);
    const isLoading = useSelector(selectAuthLoading);
    const location = useLocation();

    if (isLoading) {
        return <div>Checking authentication...</div>;
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    return children;
}