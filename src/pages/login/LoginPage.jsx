import {Link} from "react-router";

const LoginPage = () => {
    return (
        <div className="content in-center">
            <div className="block">
                <Link to="/registration">
                    registration
                </Link>
            </div>
        </div>
    )
}

export default LoginPage;