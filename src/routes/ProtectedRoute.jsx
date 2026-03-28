import {useSelector} from "react-redux";
import {Navigate} from "react-router-dom";

export default function ProtectedRoute({children, roles = [] }) {
    const { claims, isAuthenticated } = useSelector(state => state.auth);

    //! Not Authenticated
    if(!isAuthenticated) {
        return <Navigate to="/auth?mode=login" replace />
    }

    //! Authenticated ✅✅

    //! Not Authorized
    if(roles.length > 0 && !roles.some(role => role === claims.role)) {
        return <h1>Access Denied</h1>
    }

    return children;
}