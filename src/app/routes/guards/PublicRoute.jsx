import {Navigate, Outlet} from "react-router";
import {useUser} from "@/entities/user";

const PublicRoute = () => {

    const {data: user} = useUser();
    if(user) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default PublicRoute;