import {Navigate, Outlet} from "react-router";

const PrivateRoute = () => {
    if(true) {
        return <Navigate to="/sign-up" replace />
    }

    return <Outlet />
}

export default PrivateRoute;