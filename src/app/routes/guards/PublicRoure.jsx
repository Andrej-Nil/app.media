import {Navigate, Outlet} from "react-router";

const PublicRoure = () => {
    if(false) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default PublicRoure;