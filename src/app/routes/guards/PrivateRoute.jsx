import {Navigate, Outlet} from "react-router";
import {useUser} from "@/entities/user/model/useUser";

const PrivateRoute = () => {

    const {data: user} = useUser();
    if(!user) {
        return <Navigate to="/sign-in" replace />
    }

    return <Outlet />
}

export default PrivateRoute;