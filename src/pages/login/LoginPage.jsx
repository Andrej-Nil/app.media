import {Link} from "react-router";
import LoginForm from "@/features/login/ui/LoginForm";

const LoginPage = () => {
    return (
        <div className="content in-center container small">
            <LoginForm />
            <Link to="/registration">
                registration
            </Link>
        </div>
    )
}

export default LoginPage;