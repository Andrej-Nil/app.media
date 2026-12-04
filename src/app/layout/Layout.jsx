import {Outlet} from "react-router";

const Layout = () => {
    return(
        <div className="app">
            <div className="content">
                <Outlet />
            </div>
        </div>
    )
}

export default Layout;