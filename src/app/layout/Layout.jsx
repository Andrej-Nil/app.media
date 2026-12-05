import {Outlet} from "react-router";
import {Header} from "@/widgets/header";

const Layout = () => {
    return(
        <div className="app">
            <Header />
            <div className="container">
                <div className="content">
                    <Outlet />
                </div>
            </div>

        </div>

    )
}

export default Layout;