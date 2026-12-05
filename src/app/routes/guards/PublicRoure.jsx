import {Navigate, Outlet} from "react-router";
import {useUser} from "@/entities/user/model/useUser";

const PublicRoure = () => {
    const {data: user} = useUser();
    if(user) {
        return <Navigate to="/home" replace />
    }

    return <Outlet />
}

export default PublicRoure;