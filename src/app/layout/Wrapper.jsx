import {Outlet} from "react-router";
import {useUser} from "@/entities/user";
import {Loader} from "@/shared/ui/loader";

const Wrapper = () => {
    const {data, isPending} = useUser();
    return isPending ? <Loader /> : <Outlet />;
}

export default Wrapper;